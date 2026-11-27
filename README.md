# thehahndev-skills

Personal Claude skills (`brief`, `wrap`, `rundown`) packaged as a plugin marketplace.

## Install (Claude Code)

```
/plugin marketplace add thehahndev/thehahndev-skills
/plugin install thehahndev@thehahndev-skills
```

Skills appear as `thehahndev:brief`, `thehahndev:wrap` and `thehahndev:rundown`.

## Update

Edit a skill under `skills/`, bump `version` in `.claude-plugin/plugin.json`, push.
Then on each machine: `/plugin marketplace update thehahndev-skills` (or enable auto-update under `/plugin` → Marketplaces).
