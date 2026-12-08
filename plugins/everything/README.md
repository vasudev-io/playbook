# everything

Installs every plugin in the playbook in one go.

## Install

```
/plugin marketplace add vasudev-io/playbook
/plugin install everything@playbook
```

## What you get

| plugin | what it does |
|---|---|
| `design-fundamentals` | design basics, a review pass and lint rules for UI built without a designer |
| `motion-craft` | Emil Kowalski's animation and interaction skill |
| `branch-audit` | staff-engineer audit of your branch vs `main` |
| `design-research-kit` | Lazyweb research, `publish-research` and a setup skill for your GitHub Pages site |

Installing it asks for the `publish-research` settings (GitHub username and the repo to publish to). The design research workflow also needs a free Lazyweb token; run `design-research-setup` once and it walks you through it. Everything else works with no setup.

Each plugin can still be installed on its own. See the [main README](../../README.md).
