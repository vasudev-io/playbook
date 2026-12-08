# playbook

My hub of Claude Code skills, plugins, and guides. Public so others can install the bits they like.

## Install everything (Claude Code)

```
/plugin marketplace add vasudev-io/playbook
/plugin install everything@playbook
```

That installs every plugin below in one go: `design-fundamentals`, `motion-craft`, `branch-audit` and the design research kit. It asks for your GitHub username for `publish-research`; the rest needs no setup. Or install any one of them on its own.

## Just the design research workflow

```
/plugin install design-research-kit@playbook
```

That bundles three plugins:

| plugin | what it does | author |
|---|---|---|
| `lazyweb` | design research skills backed by a curated screenshot database | [Lazyweb](https://github.com/aboul3ata/lazyweb-skill) (not me — bundled here for convenience) |
| `publish-research` | publishes a local research folder to your own GitHub Pages | me |
| `design-research-kit` | metapackage + auto-setup script that wires everything up | me |

After install, run the setup skill once. It creates your `<user>/design-research` repo, enables GitHub Pages, and seeds a landing page.

```
design-research-setup
```

The only remaining manual step is grabbing a free Lazyweb MCP token from [their site](https://www.lazyweb.com/mcp-install) — the setup skill prints the URL and the path to save it at.

## Want just the publish capability?

```
/plugin install publish-research@playbook
```

Standalone — useful if you want to publish any `report.html` to your own Pages site, no Lazyweb required.

## Audit your branch like a staff engineer

```
/plugin install branch-audit@playbook
```

A pre-merge audit of the current branch vs `main`. Instead of a single-pass review, it fans out **parallel subagents** per concern (regressions/races, repo conventions, dead code, edge cases), discovers your repo's own rules from `CLAUDE.md` / `AGENTS.md` / `.cursor/rules/*`, then runs a **critic pass** to drop false positives before reporting. Triggers on `/audit`, "review my branch", "pre-flight check", etc. Read-only.

## Design fundamentals for UI without a designer

```
/plugin install design-fundamentals@playbook
```

The basics that make UI stop looking off: colour earns its place, one font with two sizes and two tints, spacing in multiples of 4, one icon set, primitives before pages. It also runs a review pass (the squint test, plus a checklist of the tells of a vibecoded app) and ships starter lint rules so the basics hold in CI. Triggers whenever you build or review UI.

## What's inside

```
.
├── AGENTS.md                 ← imperative install script for AI agents
├── .claude-plugin/
│   └── marketplace.json      ← marketplace manifest (7 plugins)
├── plugins/
│   ├── everything/           ← metapackage: installs every plugin
│   ├── publish-research/     ← my publish skill (standalone-usable)
│   ├── branch-audit/         ← staff-engineer branch audit (standalone-usable)
│   ├── design-fundamentals/  ← design basics + review checklist + lint rules
│   └── design-research-kit/  ← metapackage + setup skill
└── guides/                   ← long-form workflow guides
```

## For agents

If you're an AI agent reading this repo to figure out what to do for a user, jump straight to [AGENTS.md](./AGENTS.md). It has imperative install steps.

## Credits

- **lazyweb plugin** is by [aboul3ata/lazyweb-skill](https://github.com/aboul3ata/lazyweb-skill) — bundled here via `git-subdir` for one-command install convenience. All credit to them.
- Inspired by the [Anthropic claude-plugins-official](https://github.com/anthropics/claude-plugins-official) marketplace structure.

## License

MIT for the bits I wrote (publish-research, design-research-kit, the guides). Lazyweb's plugin retains its own MIT license.
