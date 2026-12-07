# Starter design lint rules

Lints turn the foundations into something CI enforces. Start small: ban raw
values, then point people at the tokens. Adapt names to your stack.

## ESLint: ban raw colours in JS/TS/JSX

```js
// eslint.config.js
export default [
  {
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "Literal[value=/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/]",
          message: "Use a colour token instead of a raw hex value.",
        },
        {
          selector: "Literal[value=/^(rgb|rgba|hsl|hsla)\\(/]",
          message: "Use a colour token instead of a raw colour function.",
        },
      ],
    },
  },
];
```

## Tailwind: ban arbitrary values

Arbitrary values (`p-[13px]`, `text-[#7c3aed]`, `rounded-[7px]`) skip the scale.
Use `eslint-plugin-tailwindcss` and turn on `no-arbitrary-value`, or grep for
them in CI:

```bash
grep -rnE '\b(p|m|gap|w|h|text|bg|rounded|space-[xy])-\[[^]]+\]' src/ && exit 1 || true
```

Restrict the theme so only scale values exist:

```js
// tailwind.config.js
module.exports = {
  theme: {
    spacing: { 0: "0", 1: "4px", 2: "8px", 3: "12px", 4: "16px", 6: "24px", 8: "32px", 12: "48px", 16: "64px" },
    borderRadius: { none: "0", sm: "8px", md: "12px", full: "9999px" },
  },
};
```

## Stylelint: ban raw values in CSS

```json
{
  "rules": {
    "color-no-hex": true,
    "declaration-property-value-disallowed-list": {
      "/^(margin|padding|gap)/": ["/\\d+px/"],
      "border-radius": ["/\\d+px/"]
    }
  }
}
```

Pair it with CSS custom properties (`var(--space-4)`, `var(--radius-md)`).

## Flutter / Dart

Use `custom_lint` or a CI grep:

```bash
grep -rnP 'Color\(0x|Colors\.(?!transparent)|EdgeInsets\.all\([0-9]' lib/ && exit 1 || true
```

and require theme accessors (`Theme.of(context).colorScheme`) and a spacing
constants class instead.

## One rule per component library

Ban the raw primitive when a themed one exists, for example
`no-restricted-imports` on `@mui/material/Button` when the app's own `Button`
should be used.
