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
