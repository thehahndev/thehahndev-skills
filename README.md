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

## Writing instructions

`instructions/writing.md` holds the writing instructions for every Claude Code session. It is the only copy.

Each machine and each cloud environment has a one-line `~/.claude/CLAUDE.md` that imports it:

```
@~/.claude/plugins/marketplaces/thehahndev-skills/instructions/writing.md
```

A cloud environment's setup script writes that line. An edit needs no version bump.
It reaches a laptop at the next marketplace update, and a cloud environment within about two days.
