// Tries a skill in throwaway sessions and answers its questions with the first option.
// Usage: node scripts/try-skill.mjs <skill> "<opening message>" [--model opus] [--runs 3]
//
// The opening message sets the scene; the skill runs after Claude replies to it.
// Sessions get only the tools below, no MCP servers, and an empty folder, so a run
// cannot change files, message other sessions or merge anything.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const TOOLS = ['AskUserQuestion', 'Skill', 'Read', 'Glob', 'Grep'];
const TIMEOUT_MS = 5 * 60 * 1000;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    model: { type: 'string', default: 'opus' },
    runs: { type: 'string', default: '3' },
  },
});
const [skill, opening] = positionals;
const runs = Number(values.runs);
if (!skill || !opening || !Number.isInteger(runs) || runs < 1) {
  console.error('Usage: node scripts/try-skill.mjs <skill> "<opening message>" [--model opus] [--runs 3]');
  process.exit(2);
}

function run() {
  return new Promise((resolve) => {
    const cwd = mkdtempSync(join(tmpdir(), 'try-skill-'));
    const log = [];
    let turns = 0;
    let failure = 'the session ended early';

    const claude = spawn('claude', [
      '-p', '--verbose',
      '--input-format', 'stream-json',
      '--output-format', 'stream-json',
      // `stdio` sends permission requests, including AskUserQuestion, to this script.
      '--permission-prompt-tool', 'stdio',
      '--plugin-dir', fileURLToPath(new URL('..', import.meta.url)),
      '--model', values.model,
      '--tools', TOOLS.join(','),
      '--strict-mcp-config',
      '--no-session-persistence',
    ], { cwd, stdio: ['pipe', 'pipe', 'pipe'] });

    const send = (message) => claude.stdin.write(`${JSON.stringify(message)}\n`);
    const say = (content) => send({ type: 'user', message: { role: 'user', content } });
    const stop = (reason) => {
      failure = reason;
      claude.kill();
    };
    const timer = setTimeout(() => stop('timed out'), TIMEOUT_MS);

    claude.stdin.on('error', () => {});
    claude.stderr.on('data', (data) => log.push(`stderr: ${data}`));
    claude.on('error', (error) => { failure = error.message; });
    claude.on('close', () => {
      clearTimeout(timer);
      rmSync(cwd, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
      resolve({ log, failure });
    });

    createInterface({ input: claude.stdout }).on('line', (line) => {
      let event;
      try { event = JSON.parse(line); } catch { return; }

      if (event.type === 'system' && event.subtype === 'init') {
        const extra = event.tools.filter((tool) => !TOOLS.includes(tool));
        if (!event.tools.includes('AskUserQuestion')) stop('AskUserQuestion is not available');
        else if (extra.length) stop(`unexpected tools: ${extra.join(', ')}`);
      }

      if (event.type === 'control_request' && event.request.subtype === 'can_use_tool') {
        const { tool_name: tool, input } = event.request;
        let response = { behavior: 'deny', message: 'Not available in a skill test.' };
        if (tool === 'AskUserQuestion') {
          const answers = {};
          log.push(`AskUserQuestion: ${input.questions.length} question(s)`);
          for (const { question, options } of input.questions) {
            log.push(`  ${question}`, ...options.map((o) => `    - ${o.label}: ${o.description}`));
            answers[question] = options[0].label;
          }
          response = { behavior: 'allow', updatedInput: { ...input, answers } };
        }
        send({ type: 'control_response', response: { subtype: 'success', request_id: event.request_id, response } });
      }

      if (event.type === 'assistant' && turns > 0) {
        for (const block of event.message.content) {
          if (block.type === 'text') log.push(block.text);
          if (block.type === 'tool_use' && block.name !== 'AskUserQuestion') log.push(`Tool: ${block.name}`);
        }
      }

      if (event.type === 'result') {
        turns += 1;
        if (event.is_error) stop(event.result ?? event.subtype);
        else if (turns === 1) say(`/thehahndev:${skill}`);
        else {
          failure = null;
          claude.stdin.end();
        }
      }
    });

    say(opening);
  });
}

const results = await Promise.all(Array.from({ length: runs }, run));
results.forEach(({ log, failure }, i) => {
  console.log(`\n=== Run ${i + 1} of ${runs}: ${failure ? `FAILED, ${failure}` : 'finished'}\n${log.join('\n')}`);
});
process.exit(results.some(({ failure }) => failure) ? 1 : 0);
