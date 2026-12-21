# SegmentedControl

A row of toggle buttons where one is pressed, e.g. the groups' Grid / Map view. Controlled.

**Status:** complete

## When to use

- Switch between two or three views (Grid / Map)
- Controlled

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { SegmentedControl } from '@/components/SegmentedControl';
```

## Basic usage

```tsx
<SegmentedControl label="View" value={view} onChange={setView} options={options} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` * | `SegmentedOption[]` | — | The choices, each with an optional icon |
| `value` * | `string` | — | The selected option's `value` |
| `onChange` * | `(value: string) => void` | — | — |
| `label` * | `string` | — | Names the group for screen readers, e.g. "View" |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-segmented-control` | Always |
| `wpc-segmented-control__option` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-background` | color |
| `--wpc--color-border` | border |
| `--wpc--color-surface` | background-color |
| `--wpc--color-surface-tint` | background-color |
| `--wpc--color-text-strong` | background-color, color |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-weight-medium` | font-weight |
| `--wpc--radius-full` | border-radius |
| `--wpc--spacing-2x-small` | padding |
| `--wpc--spacing-medium` | padding-inline |
| `--wpc--spacing-x-small` | gap |

- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).
- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 1px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

No changes.

## Accessibility

- A labelled group of toggle buttons with `aria-pressed`

## Open questions

None.
