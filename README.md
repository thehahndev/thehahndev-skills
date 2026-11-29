# thehahndev-skills

Personal Claude skills (`ask`, `brief`, `wrap`, `rundown`, `coordinator`) packaged as a plugin marketplace.

## Install (Claude Code)

```
/plugin marketplace add thehahndev/thehahndev-skills
/plugin install thehahndev@thehahndev-skills
```

Skills appear as `thehahndev:ask`, `thehahndev:brief`, `thehahndev:wrap`, `thehahndev:rundown` and `thehahndev:coordinator`.

## Update

Edit a skill under `skills/`, bump `version` in `.claude-plugin/plugin.json`, push.
Then on each machine: `/plugin marketplace update thehahndev-skills` (or enable auto-update under `/plugin` → Marketplaces).
