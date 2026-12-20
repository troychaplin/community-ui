# Stat

A figure with its label: members, events a month, the year a group started

**Status:** complete

## When to use

- A figure with its label: members, events, founding year
- Not for long text

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { Stat } from '@/components/Stat';
```

## Basic usage

```tsx
<Stat value="9,400+" label="Members" />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` * | `ReactNode` | — | — |
| `label` * | `ReactNode` | — | — |
| `size` | `'medium' \| 'large'` | — | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-stat` | Always |
| `wpc-stat__value` | Element |
| `wpc-stat__label` | Element |
| `wpc-stat--medium` | Modifier |
| `wpc-stat--large` | Modifier |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-text-muted` | color |
| `--wpc--color-text-strong` | color |
| `--wpc--font-family-display` | font-family |
| `--wpc--font-size-2x-large` | font-size |
| `--wpc--font-size-heading-medium` | font-size |
| `--wpc--font-weight-semibold` | font-weight |
| `--wpc--letter-spacing-tight` | letter-spacing |
| `--wpc--line-height-flat` | line-height |
| `--wpc--spacing-2x-small` | gap |

- Uses the `mono-label` mixin (`--wpc--font-family-mono`, `--wpc--font-size-x-small`, `--wpc--letter-spacing-wide`).

## Responsive behaviour

No changes.

## Accessibility

- Plain text in reading order: value, then label

## Open questions

None.
