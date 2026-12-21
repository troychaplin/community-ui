# Logo

The station-ring mark and site name, linking home

**Status:** complete

## When to use

- The site mark and name in the header, menu and footer

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { Logo } from '@/components/Logo';
```

## Basic usage

```tsx
<Logo />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | — | The site name beside the mark |
| `href` | `string` | `'/'` | Where the logo links |
| `size` | `'medium' \| 'large'` | — | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-logo` | Always |
| `wpc-logo__mark` | Element |
| `wpc-logo__dot` | Element |
| `wpc-logo--medium` | Modifier |
| `wpc-logo--large` | Modifier |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-accent` | background-color |
| `--wpc--color-text-strong` | color |
| `--wpc--font-family-display` | font-family |
| `--wpc--font-size-2x-large` | font-size |
| `--wpc--font-size-x-large` | font-size |
| `--wpc--font-weight-bold` | font-weight |
| `--wpc--letter-spacing-tight` | letter-spacing |
| `--wpc--line-height-flat` | line-height |
| `--wpc--radius-full` | border-radius |

- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

## Responsive behaviour

No changes.

## Accessibility

- A link home; its name is the visible site name
- The mark is decorative

## Open questions

None.
