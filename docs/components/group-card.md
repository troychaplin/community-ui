# GroupCard

A meetup group: its station code on a dark panel crossed by its region's line, then its details. The whole card links to the group.

**Status:** complete

## When to use

- A meetup group in the directory: `full` in grids, `compact` on phones

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { GroupCard } from '@/components/GroupCard';
```

## Basic usage

```tsx
<GroupCard {...group} variant="compact" />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `href` * | `string` | — | — |
| `code` * | `string` | — | The group's station code, e.g. "YOW" |
| `name` * | `string` | — | — |
| `region` * | `Region` | — | Colours the card's line, dot and panel glow |
| `regionLabel` * | `string` | — | The province or region as it should read, e.g. "Ontario" |
| `description` | `string` | — | — |
| `badge` | `string` | — | The pill in the corner, e.g. "New" |
| `stats` | `{ value: string; label: string }[]` | — | Shown in a row on the full card; the first is the compact card's meta |
| `organizers` | `Person[]` | — | People to show as avatars in the footer |
| `organizerTotal` | `number` | — | All organizers, when `organizers` lists only some; sets the "+N" count |
| `organizersLabel` | `string` | `'Organizers'` | Names the avatar list for screen readers |
| `ctaLabel` | `string` | `'View group'` | The "View group" text in the footer. Visual only: the title is the link |
| `variant` | `'full' \| 'compact'` | `'full'` | `full` for the grid, `compact` for phones and tight lists |
| `headingLevel` | `keyof typeof headingLevelClasses` | `3` | Heading level of the title, to fit the page outline |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-group-card` | Always |
| `wpc-group-card__panel` | Element |
| `wpc-group-card__code` | Element |
| `wpc-group-card__badge` | Element |
| `wpc-group-card__line` | Element |
| `wpc-group-card__station` | Element |
| `wpc-group-card__body` | Element |
| `wpc-group-card__region` | Element |
| `wpc-group-card__name` | Element |
| `wpc-group-card__link` | Element |
| `wpc-group-card__description` | Element |
| `wpc-group-card__stats` | Element |
| `wpc-group-card__stat` | Element |
| `wpc-group-card__footer` | Element |
| `wpc-group-card__cta` | Element |
| `wpc-group-card--full` | Modifier |
| `wpc-group-card--compact` | Modifier |
| `wpc-group-card__summary` | Element |
| `wpc-group-card__meta` | Element |
| `wpc-group-card__arrow` | Element |
| `…--region-{name}` | Sets the region colours (`--wpc-region`, `-text`, `-tint`) |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-border` | border, border-block |
| `--wpc--color-border-hover` | border-color |
| `--wpc--color-heading` | color |
| `--wpc--color-inverse-surface` | border |
| `--wpc--color-link` | color |
| `--wpc--color-surface` | background-color |
| `--wpc--color-surface-tint` | background-color |
| `--wpc--color-text` | color |
| `--wpc--color-text-muted` | color |
| `--wpc--color-text-strong` | color |
| `--wpc--color-white` | background-color |
| `--wpc--font-family-display` | font-family |
| `--wpc--font-size-2x-large` | font-size |
| `--wpc--font-size-heading-large` | font-size |
| `--wpc--font-size-heading-medium` | font-size |
| `--wpc--font-size-medium` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-size-x-large` | font-size |
| `--wpc--font-size-x-small` | font-size |
| `--wpc--font-weight-bold` | font-weight |
| `--wpc--font-weight-medium` | font-weight |
| `--wpc--font-weight-semibold` | font-weight |
| `--wpc--letter-spacing-tight` | letter-spacing |
| `--wpc--line-height-flat` | line-height |
| `--wpc--line-height-normal` | line-height |
| `--wpc--radius-full` | border-radius |
| `--wpc--radius-lg` | border-radius |
| `--wpc--shadow-raised` | box-shadow |
| `--wpc--spacing-2x-small` | gap, padding-block-start |
| `--wpc--spacing-large` | gap, left, padding |
| `--wpc--spacing-medium` | padding |
| `--wpc--spacing-small` | gap, margin, padding-block, padding-inline |
| `--wpc--spacing-x-small` | gap, margin |
| `--wpc--transition-fast` | value |

- Applies the `inverse-roles` mixin, which re-declares the colour roles for a dark surface.
- Uses the `mono-label` mixin (`--wpc--font-family-mono`, `--wpc--font-size-x-small`, `--wpc--letter-spacing-wide`).
- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).
- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 1px, 2px, 4px, 6px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

Fills its grid cell, so every card in a row is as tall as the tallest. In a stretched full card the stats and footer drop to the bottom, lined up across the row. Choose `compact` for phones.

## Accessibility

- An `<article>`; the name link covers the card
- The code panel is decorative and hidden; stats are a `<dl>`

## Open questions

None.
