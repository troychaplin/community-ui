# Components

The component plan: the conventions every component follows and the inventory of what exists.

## How to use these docs

- **One doc per component.** Each component has its own file in this folder (e.g. `button.md`), following [`_template.md`](./_template.md). The inventory links to each doc.
- **Status** moves through `planned` → `specced` → `complete`.
- **Designs** go in `docs/design/` as exports. Crops for individual docs are cut from those and saved in `docs/components/images/`.
- **Review** components in Storybook: `pnpm storybook` locally, or the deployed copy on GitHub Pages. Each component has a `ComponentName.stories.tsx` beside it.
- **Tokens** come from [`c2b.config.json`](../../c2b.config.json) (prefix `wpc`). Docs refer to tokens by role (`--wpc--color-text`, `--wpc--spacing-medium`) rather than raw values.

## Conventions

### Files

```
src/components/ComponentName/
├── ComponentName.tsx          # implementation
├── index.ts                   # barrel: export { ComponentName } and type { ComponentNameProps }
├── ComponentName.stories.tsx  # Storybook stories, titled `Components/<Group>/<Spaced Name>`
└── styles.scss                # component styles (omit if none)
docs/components/component-name.md
```

- Named exports only: the component and its `ComponentNameProps` interface. No default exports.
- Subcomponents attach with `Object.assign` and set an explicit `displayName` (`Card.Header`).

### Styling

- Global SCSS imported in the TSX (`import './styles.scss'`), with BEM classes prefixed `wpc-`: `wpc-block`, `wpc-block--modifier`, `wpc-block__element`.
- Every visual value comes from a `--wpc--*` token. If a value has no token, add it to `c2b.config.json` and run `pnpm tokens`. Never edit the generated `src/styles/wpc-*` files.
- Breakpoints use the generated mixins, mobile-first: `@use '../../styles/wpc-variables' as *;` then `@include above-mobile { … }` / `above-tablet` (600px / 960px, from the `viewport` tokens).
- Modifier classes for a token scale are generated from the `$wpc-spacing` and `$wpc-radius` maps, so new token steps get classes with no component edit.
- Global styles live in `src/styles/main.scss`, imported once by `.storybook/preview.ts`: modern-normalize, the generated tokens, `base/*` (focus, selection, alignment widths, `.sr-only`) and the generated base, layout and typography CSS.

### Colours

- **Palette:** literal colours named `{family}-{step}`, plus `white` and `black`. Keep a step meaning the same lightness in every family, so steps can be swapped between families. See **Overview / Stylebook / Colors**.
- **Roles** (`--wpc--color-text`, `-heading`, `-text-muted`, `-border`, `-border-hover`, `-primary`, `-accent`…) say what a colour is for and point at palette steps.
- Components read roles, not palette steps, for anything that should follow a section. A dark section re-declares the roles, and everything inside follows with no props.

### Props

- Shared option sets live in [`src/utils/propClasses.tsx`](../../src/utils/propClasses.tsx). Derive prop types from them with `keyof typeof` so the two can't drift.
- Use a discriminated union for polymorphic shapes (a Button with `href` renders a link, otherwise a `<button>`).
- Spread `...rest` onto the root element so consumers can pass ARIA and HTML attributes. Interactive components extend the underlying element's props.

### Links and client code

- Components never import a router. Links render `Link` from [`src/components/LinkProvider`](../../src/components/LinkProvider/), a plain `<a>` by default; an app hands it its router's link component through `LinkProvider`. That keeps components working in Storybook, c2b and any app. `'use client'` marks components with state, effects or context, for any Server Components consumer.
- Interactive components are controlled (`value` + `onChange`) and hold no state. A small wrapper in the story owns the state.
- Components take their user-facing strings as props with English defaults, so a consumer can pass translations.

### Code style

- `undefined`, not `''`, for a conditional `className`.
- Early returns over ternaries for branching render logic.
- No commented-out code and no `TODO` stubs.

## Inventory

Grouped as in Storybook, where each component is titled `Components/<Group>/<Name>`. Add a group as the first component that needs it lands.

### Utilities

| Component | Variants / notes | Depends on | Status |
|---|---|---|---|
| LinkProvider | supplies an app's router link to every component that renders a link; plain `<a>` without one | — | complete |
