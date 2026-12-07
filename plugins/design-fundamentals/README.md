# design-fundamentals

Design basics for people, and agents, shipping UI without a designer. It is the
skill version of my essay *design for dummies (in the new age of ai)*.

## Install

In Claude Code:

```
/plugin marketplace add vasudev-io/playbook
/plugin install design-fundamentals@playbook
```

No configuration required.

## Use it

It triggers on its own when you build or review UI. You can also ask:

- "review this screen"
- "why does this look off"
- "does this look AI-generated"
- "set up design tokens and lint rules"

## What it does

1. **Follows what exists.** Uses the project's tokens, components and rules before anything else.
2. **Foundations.** Colour earns its place. One font, two sizes, two tints. Spacing in multiples of 4. One or two radii. One icon set. Primitives, then composites, then pages.
3. **UX basics.** One primary action per screen, no dead clicks, feedback within 100ms.
4. **Review pass.** The squint test, plus a checklist of the tells of a vibecoded app, reported with `file:line` and a fix.
5. **Makes it stick.** Starter lint rules (ESLint, Tailwind, Stylelint, Flutter) in `references/lint-rules.md`.
6. **Defaults.** When nobody said, it follows the system, picks the safe middle, and tells you what it chose.

## License

MIT
