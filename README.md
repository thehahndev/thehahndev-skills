# thehahndev-skills

Personal Claude skills (`ask`, `brief`, `wrap`, `rundown`, `coordinator`, `remind`, `tidy`) packaged as a plugin marketplace.

## Install (Claude Code)

```
/plugin marketplace add thehahndev/thehahndev-skills
/plugin install thehahndev@thehahndev-skills
```

Skills appear with the `thehahndev:` prefix, such as `thehahndev:ask`.

## Update

Edit a skill under `skills/`, bump `version` in `.claude-plugin/plugin.json`, and open a pull request. It can merge once `check` passes.
After the merge, on each machine: `/plugin marketplace update thehahndev-skills` (or enable auto-update under `/plugin` → Marketplaces).

## Instructions

`instructions/` holds the instructions that every Claude Code session loads. Each file is the only copy.

- `index.md` imports the other files. A new instruction file needs one new line here.
- `writing.md` holds the communication instructions.
- `engineering.md` holds the engineering requirements.

Each machine and each cloud environment has a `~/.claude/CLAUDE.md` that imports the index:

```
@~/.claude/plugins/marketplaces/thehahndev-skills/instructions/index.md
```

A cloud environment's setup script writes that line. An edit needs no version bump.
It reaches a laptop at the next marketplace update, and a cloud environment within about two days.
