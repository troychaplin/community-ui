# NetworkMap

The transit-style map of meetup groups: region lines joining station labels. Data driven, so the same component draws any country.

**Status:** complete

## When to use

- The transit-style map of groups in the home hero
- Data driven: stations, lines and callout come in as props

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { NetworkMap } from '@/components/NetworkMap';
```

## Basic usage

```tsx
<NetworkMap label="Map of meetup groups" stations={stations} lines={lines} legend={legend} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `stations` * | `MapStation[]` | — | — |
| `lines` * | `MapLine[]` | — | — |
| `width` | `number` | `1440` | The grid the stations, lines and callout are placed on; the map scales to its container |
| `height` | `number` | `420` | With `width`, the grid stations are placed on |
| `label` * | `string` | — | Names the map for screen readers |
| `legend` | `{ region: Region; label: string }[]` | — | Region names with their dots, shown under the map as its caption |
| `legendLabel` | `string` | `'Regions'` | Names the legend for screen readers |
| `callout` | `MapCallout` | — | A card pinned on the map, linking to an event; placed on the map's grid |
| `highlight` | `string` | — | A station to circle, e.g. the next meetup's |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-network-map` | Always |
| `wpc-network-map__drawing` | Element |
| `wpc-network-map__line` | Element |
| `wpc-network-map__station` | Element |
| `wpc-network-map--featured` | Modifier |
| `wpc-network-map__highlight` | Element |
| `wpc-network-map__labels` | Element |
| `wpc-network-map__label` | Element |
| `wpc-network-map--above` | Modifier |
| `wpc-network-map--below` | Modifier |
| `wpc-network-map__label-link` | Element |
| `wpc-network-map__name` | Element |
| `wpc-network-map__code` | Element |
| `wpc-network-map__callout` | Element |
| `wpc-network-map__callout-eyebrow` | Element |
| `wpc-network-map__callout-title` | Element |
| `wpc-network-map__callout-meta` | Element |
| `wpc-network-map__legend` | Element |
| `wpc-network-map__legend-list` | Element |
| `wpc-network-map__legend-item` | Element |
| `…--region-{name}` | Sets the region colours (`--wpc-region`, `-text`, `-tint`) |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-background` | fill, stroke |
| `--wpc--color-border-hover` | border |
| `--wpc--color-inverse-positive` | color |
| `--wpc--color-link` | stroke |
| `--wpc--color-surface` | background-color |
| `--wpc--color-text` | color |
| `--wpc--color-text-muted` | color |
| `--wpc--color-text-strong` | color, fill, stroke |
| `--wpc--font-size-medium` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-size-x-small` | font-size |
| `--wpc--font-weight-semibold` | font-weight |
| `--wpc--letter-spacing-wider` | letter-spacing |
| `--wpc--line-height-flat` | line-height |
| `--wpc--line-height-snug` | line-height |
| `--wpc--radius-lg` | border-radius |
| `--wpc--root-padding-right` | right |
| `--wpc--spacing-2x-small` | gap |
| `--wpc--spacing-large` | gap |
| `--wpc--spacing-medium` | padding |
| `--wpc--spacing-small` | padding, transform |
| `--wpc--spacing-x-small` | gap |

- Uses the `mono-label` mixin (`--wpc--font-family-mono`, `--wpc--font-size-x-small`, `--wpc--letter-spacing-wide`).
- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).

Raw values: 12px, 1px, 2px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

Scales to its container; Hero only shows it above 960px, where labels have room.

## Accessibility

- A labelled `<figure>`; the drawing is hidden and the station labels are real text (links with `href`)
- Lines are decorative; regions are named in the legend

## Open questions

None.
