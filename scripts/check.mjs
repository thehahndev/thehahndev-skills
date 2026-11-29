// Checks the plugin before it reaches machines with auto-update on.
// Usage: node scripts/check.mjs [base ref, default origin/main]
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const base = process.argv[2] ?? 'origin/main';
const manifest = '.claude-plugin/plugin.json';
const problems = [];
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();

// Not --strict: it fails on the root CLAUDE.md, which is for work on this repo, not for the plugin.
const { status, error, stdout, stderr } = spawnSync('claude', ['plugin', 'validate', '.'], { encoding: 'utf8' });
if (status !== 0) problems.push(error?.message ?? stdout + stderr);

for (const name of readdirSync('skills')) {
  const [, frontmatter = ''] = readFileSync(`skills/${name}/SKILL.md`, 'utf8').split(/^---\r?$/m);
  if (!/^disable-model-invocation: true\r?$/m.test(frontmatter)) {
    problems.push(`skills/${name}/SKILL.md needs "disable-model-invocation: true". Skills here are user-invoked.`);
  }
}

// Auto-update only picks up a new version number.
const skillsChanged = git('diff', '--name-only', git('merge-base', base, 'HEAD'), '--', 'skills')
  || git('ls-files', '--others', '--exclude-standard', '--', 'skills');
const { version } = JSON.parse(readFileSync(manifest, 'utf8'));
if (skillsChanged && version === JSON.parse(git('show', `${base}:${manifest}`)).version) {
  problems.push(`skills/ changed, but the version in ${manifest} is still ${version}.`);
}

console.log(problems.length ? problems.join('\n\n') : 'All checks passed.');
process.exit(problems.length ? 1 : 0);
