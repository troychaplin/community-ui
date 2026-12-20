# RegionDot

A decorative dot in a region's line colour. Always pair it with the region's name in text.

**Status:** complete

## When to use

- Mark a region in tabs, legends and eyebrows
- Always beside the region name
- Not as the only sign of a region

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { RegionDot } from '@/components/RegionDot';
```

## Basic usage

```tsx
<RegionDot region="ontario" />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `region` * | `Region` | — | — |
| `size` | `'small' \| 'medium'` | — | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-region-dot` | Always |
| `wpc-region-dot--small` | Modifier |
| `wpc-region-dot--medium` | Modifier |
| `…--region-{name}` | Sets the region colours (`--wpc-region`, `-text`, `-tint`) |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--radius-full` | border-radius |

- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).

## Responsive behaviour

No changes.

## Accessibility

- Hidden from assistive tech: colour is never the only meaning
- Teal and amber dots are under 3:1 on white, so they rely on the label beside them

## Open questions

None.
