# RegionFilter

Filters the groups by province or region. Controlled: the app owns `value`.

**Status:** complete

## When to use

- Filter groups by province or region
- `responsive` shows tabs from 600px and a dropdown on phones

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { RegionFilter } from '@/components/RegionFilter';
```

## Basic usage

```tsx
<RegionFilter options={regions} value={region} onChange={setRegion} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` * | `RegionOption[]` | — | The choices; give the "All" option no `region` so it has no dot |
| `value` * | `string` | — | The selected option's `value` |
| `onChange` * | `(value: string) => void` | — | — |
| `label` | `string` | `'Province or region'` | Names the filter; shown above the select |
| `variant` | `'tabs' \| 'select' \| 'responsive'` | `'responsive'` | `tabs` for a row of pills, `select` for a dropdown, `responsive` for tabs on wide screens and a dropdown on phones |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-region-filter` | Always |
| `wpc-region-filter__tabs` | Element |
| `wpc-region-filter__tab` | Element |
| `wpc-region-filter__select-field` | Element |
| `wpc-region-filter__label` | Element |
| `wpc-region-filter__control` | Element |
| `wpc-region-filter__control--stripe` | Modifier: the selected option has no region, so the marker is the stripe of region bars |
| `wpc-region-filter__marker` | Element |
| `wpc-region-filter__bar` | Element |
| `wpc-region-filter__select` | Element |
| `wpc-region-filter__chevron` | Element |
| `wpc-region-filter--responsive` | Modifier |
| `…--region-{name}` | Sets the region colours (`--wpc-region`, `-text`, `-tint`) |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-background` | color |
| `--wpc--color-border` | border |
| `--wpc--color-border-hover` | border-color |
| `--wpc--color-surface` | background-color |
| `--wpc--color-text` | color |
| `--wpc--color-text-strong` | background-color, border-color, color |
| `--wpc--font-size-large` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-weight-medium` | font-weight |
| `--wpc--radius-full` | border-radius |
| `--wpc--radius-md` | border-radius |
| `--wpc--radius-sm` | border-radius |
| `--wpc--spacing-medium` | left, padding-inline, right |
| `--wpc--spacing-x-small` | gap |

- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).
- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 1px, 3px, 5px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

`responsive`: dropdown on phones, tabs above 600px.

## Accessibility

- Tabs are toggle buttons with `aria-pressed` in a labelled group
- The dropdown is a native `<select>` with a visible label

## Open questions

None.
