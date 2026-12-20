# ArrowLink

A text link with a trailing arrow, for "View group", "All events" and the like

**Status:** complete

## When to use

- "View group", "All events" and other text links that lead on
- `external` for links that open a new tab
- Not for primary actions; use Button

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { ArrowLink } from '@/components/ArrowLink';
```

## Basic usage

```tsx
<ArrowLink href="/events">All events</ArrowLink>
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `href` * | `string` | — | — |
| `children` * | `ReactNode` | — | — |
| `external` | `boolean` | `false` | Opens in a new tab and shows an up-right arrow |
| `newTabLabel` | `string` | `'(opens in a new tab)'` | Read by screen readers after the label of an external link |
| `size` | `'small' \| 'medium'` | `'medium'` | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-arrow-link` | Always |
| `wpc-arrow-link--small` | Modifier |
| `wpc-arrow-link--medium` | Modifier |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-link` | color |
| `--wpc--font-size-medium` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-weight-semibold` | font-weight |
| `--wpc--line-height-snug` | line-height |
| `--wpc--spacing-2x-small` | gap |
| `--wpc--transition-fast` | transition |

- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 2px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

No changes.

## Accessibility

- External links say they open a new tab to screen readers
- Colour comes from the `link` role, lightened in dark sections

## Open questions

None.
