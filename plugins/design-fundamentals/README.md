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

## Does it help?

Same brief, same model (Sonnet), fresh context, once without the skill and once
with it: *the home dashboard for Tally, a habit tracker, at 1280×800*.

| without | with |
| --- | --- |
| ![without the skill](examples/tally-without.png) | ![with the skill](examples/tally-with.png) |

| | without | with |
| --- | --- | --- |
| hex colours in the CSS | 20 | 12, all behind tokens |
| accent colours | 2 (green + orange) | 1 |
| typefaces | 2 (Fraunces + Inter) | 1 |
| corner radii | 5 (6, 8, 10, 14, 99) | 2 (8, 12) |
| spacing values off the 4px scale | 7 (2, 5, 6, 9, 10, 14, 18) | 0 |
| emoji used as icons | 7 🔥 | 0 |

Honest read: without the skill the page is already decent and has more
personality. What the skill buys is a system. One accent, tokens for colour,
space and radius, no emoji icons, nothing off the scale. That is the part that
holds up once a second screen, a second person or a second agent touches the
code.

It also showed two gaps, now fixed in the skill: the run with the skill still
used five font sizes, and it reviewed its code without rendering it (the page
ran 5px past the viewport). The review pass now says to render it, look at it,
and count sizes, accents and radii against a budget.

Both pages are in [`examples/tally/`](examples/tally/).

## License

MIT
