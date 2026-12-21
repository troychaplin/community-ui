# NearbyGroups

Neighbouring groups as stops on a line, with the current group marked "You are here". Each stretch of line takes the colour of its region.

**Status:** complete

## When to use

- Neighbouring groups on a group page, as stops on a line
- Mark the page's own group with `current`

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { NearbyGroups } from '@/components/NearbyGroups';
```

## Basic usage

```tsx
<NearbyGroups items={nearbyGroups} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` * | `NearbyGroup[]` | — | — |
| `currentLabel` | `string` | `'You are here'` | Shown on the current group's card |
| `headingLevel` | `keyof typeof headingLevelClasses` | `3` | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-nearby-groups` | Always |
| `wpc-nearby-groups__stop` | Element |
| `wpc-nearby-groups__station` | Element |
| `wpc-nearby-groups__card` | Element |
| `wpc-nearby-groups__code` | Element |
| `wpc-nearby-groups__name` | Element |
| `wpc-nearby-groups__link` | Element |
| `wpc-nearby-groups__meta` | Element |
| `wpc-nearby-groups__stop--current` | Element |
| `…--region-{name}` | Sets the region colours (`--wpc-region`, `-text`, `-tint`) |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-background` | background-color, border |
| `--wpc--color-border` | border |
| `--wpc--color-border-hover` | border-color |
| `--wpc--color-heading` | color |
| `--wpc--color-inverse-surface` | background-color, border-color |
| `--wpc--color-surface` | background-color |
| `--wpc--color-text-muted` | color |
| `--wpc--color-text-strong` | color |
| `--wpc--font-family-display` | font-family |
| `--wpc--font-family-sans` | font-family |
| `--wpc--font-size-heading-small` | font-size |
| `--wpc--font-size-medium` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-weight-bold` | font-weight |
| `--wpc--font-weight-semibold` | font-weight |
| `--wpc--letter-spacing-normal` | letter-spacing |
| `--wpc--line-height-flat` | line-height |
| `--wpc--line-height-snug` | line-height |
| `--wpc--radius-full` | border-radius |
| `--wpc--radius-lg` | border-radius |
| `--wpc--shadow-raised` | box-shadow |
| `--wpc--spacing-2x-small` | gap, margin-block-end |
| `--wpc--spacing-large` | padding, padding-inline |
| `--wpc--spacing-medium` | gap, padding-block-end |
| `--wpc--spacing-small` | gap |
| `--wpc--transition-fast` | value |

- Applies the `inverse-roles` mixin, which re-declares the colour roles for a dark surface.
- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).
- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 1px, 2px, 5px, 6px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

Stops run across above 960px and down the left below.

## Accessibility

- An ordered list; the current stop has `aria-current="page"`
- Each other stop is one link; stations and codes are hidden

## Open questions

None.
