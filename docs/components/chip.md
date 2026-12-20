# Chip

A small uppercase label: a group code, a post category, a status

**Status:** complete

## When to use

- Group codes ("YOW · Ottawa"), post categories, statuses
- `region` colours it with the region tint
- Not for actions or filters; use RegionFilter

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { Chip } from '@/components/Chip';
```

## Basic usage

```tsx
<Chip region="ontario">YOW · Ottawa</Chip>
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` * | `ReactNode` | — | — |
| `region` | `Region` | — | Colours the chip with a region's tint and text colour |
| `dot` | `boolean` | — | Shows a dot before the label: the region's line colour, or the text colour without one |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-chip` | Always |
| `wpc-chip__dot` | Element |
| `…--region-{name}` | Sets the region colours (`--wpc-region`, `-text`, `-tint`) |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-surface-tint` | background-color |
| `--wpc--color-text-strong` | color |
| `--wpc--radius-full` | border-radius |
| `--wpc--spacing-small` | padding-inline |
| `--wpc--spacing-x-small` | gap |

- Uses the `mono-label` mixin (`--wpc--font-family-mono`, `--wpc--font-size-x-small`, `--wpc--letter-spacing-wide`).
- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).

## Responsive behaviour

No changes.

## Accessibility

- A `<span>`, read as text
- Region chips use the darker `-text` colour on the tint, which passes AA

## Open questions

None.
