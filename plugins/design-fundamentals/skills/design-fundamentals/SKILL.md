---
name: design-fundamentals
description: Design fundamentals for building or reviewing UI without a designer. Colour, typography, spacing and rounding, icons, components, information architecture, the squint test, and a checklist for spotting a vibecoded app. Use whenever building a new screen, page, component or app; styling, theming or picking colours, fonts, spacing or radius; reviewing UI ("does this look right", "make it look better", "polish this", "why does this look off", "does this look AI-generated"); or setting up a design system, tokens or design lint rules.
---

# Design fundamentals

Most UI that looks off is not missing taste. It is missing a few basics, applied
consistently. This skill is those basics, written so an agent can apply them
without asking.

Work in this order: **follow what exists, then apply the foundations, then review.**

## 0. Follow what exists first

Before choosing anything, look for the project's own system: tokens, a theme
file, a component library, Tailwind config, a design-system package, CLAUDE.md
or AGENTS.md rules. If one exists, use it, even where these rules would choose
differently. Consistency with the codebase beats correctness in isolation.
Only invent a value when the system has none, and say that you did.

## 1. Foundations

These rules cap how many things you use, not how much character you get.
Spend the personality on one deliberate thing: a display face, the accent
colour, an illustration or a product shot. Everything around it stays quiet.

### Colour earns its place
- Build the screen in greyscale first. Add colour only where it carries meaning:
  the primary action, status (success, warning, danger), selection, links.
- One brand/accent colour. Neutrals do the rest of the work.
- Text is 2 tints: primary and secondary (muted). A third is almost always noise.
- Never hardcode hex values in components. Reference tokens.
- Check contrast: body text 4.5:1, large text and icons 3:1.

### Typography: one font, two sizes, two tints
- One typeface for UI. A marketing page may add one display face for headlines,
  chosen on purpose. A second UI face only for code (monospace).
- Most screens need 2 sizes: body and heading. Add a third only for a page title.
- Make hierarchy with weight and tint before you reach for size.
- Body 15–18px, line height ~1.5. Headings tighter (~1.2).
- Align text on a shared left edge. Centre only short, standalone content.

### Spacing and rounding
- All spacing is a multiple of 4 (8 for anything bigger than 16).
  Common scale: 4, 8, 12, 16, 24, 32, 48, 64.
- Related things sit closer than unrelated things. Space is how you group.
- Inner padding ≤ the gap outside the element.
- One or two radii across the product (for example 8 and 12). Nested
  corners: inner radius = outer radius − padding.

### Icons
- One icon set, one stroke weight, one size per context.
- Icons support labels. An icon alone needs a tooltip and an accessible name,
  unless it is universal (close, search, menu).
- Never mix filled and outlined styles in the same row.

### Components
- Primitives → composites → pages. Button, input, text, icon are primitives.
  A form row or a card is a composite. Pages only arrange composites.
- Build a component once and reuse it. Two buttons that look slightly different
  are a bug, not a variant.
- Every interactive component has these states: default, hover, pressed, focus,
  disabled, loading. Data views also need empty and error states.

## 2. UX basics

### Information architecture
- One primary action per screen. Everything else is secondary or tertiary.
- Put things where people already look for them. Settings in settings,
  destructive actions last and confirmed.
- Name things with the user's words, not the database's.

### Confusion and rage
- **Dead clicks**: anything that looks clickable must be clickable. Cards,
  avatars and underlined text get clicked; make them work or stop them looking
  like they do.
- **Rage clicks**: repeated clicks mean no feedback. Every action responds within
  100ms (pressed state, spinner, optimistic update).
- Errors say what happened and what to do next, next to where it happened.

## 3. Review pass

Run this on any UI you build or are asked to review.

### Look at it, then count
- Render it at the target viewport and look at a screenshot. Reading the code
  alone misses overflow, crowding and dead space.
- Count what you used: font sizes (2, or 3 with a page title), accent colours
  (1), radii (1 or 2), spacing values off the scale (0). Over budget means
  consolidate, not justify.

### The squint test
Blur the screen (or squint). You should still be able to tell:
1. what the screen is for,
2. where the primary action is,
3. how the content groups.

If everything is the same weight, the hierarchy is missing. If several things
shout, colour or size is overused.

### Spot a vibecoded app
Each of these is a tell. Fix every one you find:
- Purple-to-blue gradients, glows and glassmorphism with no reason to be there.
- Emoji used as icons, or an icon on every heading.
- A second accent colour that only exists to make badges pop.
- The default look of the moment, picked because nothing else was. Right now
  that is a cream background, a Fraunces serif headline and one terracotta or
  forest-green accent.
- Every element in its own card; cards inside cards.
- Five font sizes and three greys on one screen.
- Random spacing (13px, 18px, 22px) instead of a scale.
- Mixed radii; pill buttons next to square inputs.
- Centred everything, including long paragraphs and forms.
- Generic copy: "Unlock your potential", "Seamless experience", "✨ Powered by AI".
- Placeholder states shipped as real ones: no empty, loading or error states.
- Hover effects on things that do nothing (dead clicks).

Report findings as: what is wrong, where (file:line), which rule it breaks, the fix.

## 4. Make it stick

Rules in a prompt drift; rules in CI do not.
- Turn the foundations into tokens (colour, type, space, radius) in one place.
- Enforce them with lint rules so neither people nor agents can merge a raw
  value. See `references/lint-rules.md` for starter rules.
- Ship the design system as a package so every app imports the same components
  instead of copying them.
- Put the short version of these rules in CLAUDE.md / AGENTS.md so every agent
  session starts with them.

## Defaults when nobody said

When you must make a design call nobody specified:
1. Follow the existing system.
2. Otherwise pick the safe middle: neutral colours, body 16px, 8px spacing,
   8px radius, one accent.
3. Propose, do not invent: note the choice in your reply so a human can change it.
