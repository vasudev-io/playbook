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

Six greenfield briefs, each built twice by the same model (Sonnet) with fresh
context and the same tools: once without the skill, once with it. Every page is
measured in the browser from computed styles, not from its CSS source.

| brief | font sizes | typefaces | corner radii | spacing off the 4px scale | emoji or glyphs as icons |
| --- | --- | --- | --- | --- | --- |
| habit dashboard | 7 → 5 | 2 → 1 | 6 → 3 | 7 → 0 | 🔥 → none |
| pricing page | 11 → 7 | 2 → 1 | 7 → 3 | 11 → 1 | none → none |
| account settings | 8 → 3 | 1 → 1 | 4 → 3 | 9 → 0 | none → none |
| order tracking (phone) | 8 → 4 | 2 → 1 | 6 → 3 | 9 → 1 | 💬 ★ → none |
| invoice table | 9 → 3 | 2 → 1 | 7 → 3 | 11 → 0 | none → none |
| landing page | 18 → 3 | 2 → 1 | 8 → 3 | 12 → 1 | 🌍 🎙 🔒 ✦ → none |

Each cell is *without → with*. Radii include 50% circles for avatars.

| | without the skill (left) and with it (right) |
| --- | --- |
| habit dashboard | ![](examples/tally-without.png) ![](examples/tally-with.png) |
| pricing | ![](examples/greenfield/1-pricing.webp) |
| settings | ![](examples/greenfield/2-settings.webp) |
| order tracking | ![](examples/greenfield/3-tracking.webp) |
| invoices | ![](examples/greenfield/4-invoices.webp) |
| landing | ![](examples/greenfield/5-landing.webp) |

**What it fixes.** Every run with the skill used one typeface, two or three
radii and the spacing scale, with colour and space behind tokens and no emoji
as icons. Product screens (settings, tracking, invoices) come out clearly
tidier, and the invoice table goes from 53 raw hex values to 14.

**What it costs.** Without the skill the pages have more character, especially
the landing page and the pricing hero. The skill made them calmer and also
blander. Two rule changes came out of this:

- Four of the six runs without the skill reached for the same look: cream
  background, Fraunces serif headline, terracotta or green accent. It is the
  new purple gradient, so it is now on the vibecoded checklist.
- The one-typeface rule flattened marketing pages. The skill now allows one
  deliberate display face there, and says to spend personality on one thing
  instead of none.

The first run also showed the skill never rendered its own page and still used
five font sizes, which added the "look at it, then count" step to the review
pass.

Briefs, all twelve pages and the measuring script are in
[`examples/`](examples/). Re-run with `node examples/greenfield/measure.mjs`
from that folder.

## License

MIT
