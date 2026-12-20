# DateBadge

A calendar-leaf date: short month over the day

**Status:** complete

## When to use

- The date of an event on cards
- `strong` for the featured next-meetup card
- Not for times; pass those as text

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { DateBadge } from '@/components/DateBadge';
```

## Basic usage

```tsx
<DateBadge date="2027-01-14" />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `date` * | `string` | — | An ISO date, e.g. "2027-01-14" |
| `locale` | `string` | — | Formats the month and the screen reader date |
| `tone` | `'tint' \| 'strong'` | — | `tint` on a light card, `strong` for the dark badge on a featured card |
| `size` | `'medium' \| 'large'` | — | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-date-badge` | Always |
| `wpc-date-badge__month` | Element |
| `wpc-date-badge__day` | Element |
| `wpc-date-badge--tint` | Modifier |
| `wpc-date-badge--strong` | Modifier |
| `wpc-date-badge--medium` | Modifier |
| `wpc-date-badge--large` | Modifier |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-background` | color |
| `--wpc--color-surface-tint` | background-color |
| `--wpc--color-text-muted` | color |
| `--wpc--color-text-strong` | background-color, color |
| `--wpc--font-family-display` | font-family |
| `--wpc--font-size-2x-large` | font-size |
| `--wpc--font-size-heading-small` | font-size |
| `--wpc--font-weight-semibold` | font-weight |
| `--wpc--letter-spacing-wider` | letter-spacing |
| `--wpc--line-height-flat` | line-height |
| `--wpc--radius-md` | border-radius |
| `--wpc--spacing-2x-small` | gap |

- Uses the `mono-label` mixin (`--wpc--font-family-mono`, `--wpc--font-size-x-small`, `--wpc--letter-spacing-wide`).
- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).

## Responsive behaviour

No changes.

## Accessibility

- A `<time datetime>` with the full date read to screen readers; the short month and day are hidden from them
- Formats with `Intl` in the given locale (UTC, so the day never shifts)

## Open questions

None.
