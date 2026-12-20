# Button

A button, or a link styled as one when it has an `href`

**Status:** complete

## When to use

- The main or secondary action in a section: search, RSVP, send
- With `href` for navigation that should look like a button
- Not for inline text links; use ArrowLink

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { Button } from '@/components/Button';
```

## Basic usage

```tsx
<Button href="/groups" variant="outline">View all groups</Button>
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| — | — | — | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-button` | Always |
| `wpc-button--small` | Modifier |
| `wpc-button--medium` | Modifier |
| `wpc-button--large` | Modifier |
| `wpc-button--primary` | Modifier |
| `wpc-button--strong` | Modifier |
| `wpc-button--outline` | Modifier |
| `wpc-button--subtle` | Modifier |
| `wpc-button--full-width` | Modifier |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-background` | color |
| `--wpc--color-border` | background-color |
| `--wpc--color-border-hover` | border-color |
| `--wpc--color-primary` | background-color |
| `--wpc--color-primary-hover` | background-color |
| `--wpc--color-surface-tint` | background-color |
| `--wpc--color-text` | background-color |
| `--wpc--color-text-strong` | background-color, color |
| `--wpc--color-white` | color |
| `--wpc--font-family-sans` | font-family |
| `--wpc--font-size-medium` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-weight-semibold` | font-weight |
| `--wpc--line-height-flat` | line-height |
| `--wpc--radius-full` | border-radius |
| `--wpc--spacing-large` | padding-inline |
| `--wpc--spacing-medium` | padding-inline |
| `--wpc--spacing-x-large` | padding-inline |
| `--wpc--spacing-x-small` | gap |
| `--wpc--transition-fast` | value |

- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).
- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 1px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

No changes; `fullWidth` stretches it where a layout needs.

## Accessibility

- Renders `<button type="button">` or, with `href`, a link through LinkProvider
- `strong` and `outline` follow the section roles, so they keep contrast on dark sections
- Focus ring from `--wpc--color-focus`

## Open questions

None.
