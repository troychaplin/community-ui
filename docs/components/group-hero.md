# GroupHero

The dark opening of a group page: code, name, badges, actions, next meetup and key figures

**Status:** complete

## When to use

- The dark opening of every group page
- `aside` takes the NextMeetupCard on wide screens

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { GroupHero } from '@/components/GroupHero';
```

## Basic usage

```tsx
<GroupHero code="YOW" title="WordPress Ottawa" region="ontario" breadcrumbs={<Breadcrumbs … />} actions={…} aside={<NextMeetupCard … elevated />} stats={stats} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `header` | `ReactNode` | — | The SiteHeader, drawn over the hero's background |
| `breadcrumbs` | `ReactNode` | — | Usually Breadcrumbs |
| `code` * | `string` | — | The group's station code, e.g. "YOW". Shown in a tile and as a faint watermark. |
| `title` * | `ReactNode` | — | The group's name; the page's h1 |
| `region` * | `Region` | — | — |
| `badges` | `GroupHeroBadge[]` | — | — |
| `description` | `ReactNode` | — | — |
| `actions` | `ReactNode` | — | Usually two Buttons: join and chat |
| `aside` | `ReactNode` | — | Beside the copy on wide screens, usually a NextMeetupCard. Hidden below 960px: place it in the page after the hero there. |
| `stats` | `{ value: ReactNode; label: ReactNode }[]` | — | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-group-hero` | Always |
| `wpc-group-hero__watermark` | Element |
| `wpc-group-hero__inner` | Element |
| `wpc-group-hero__main` | Element |
| `wpc-group-hero__copy` | Element |
| `wpc-group-hero__badges` | Element |
| `wpc-group-hero__badge` | Element |
| `wpc-group-hero--region` | Modifier |
| `wpc-group-hero--positive` | Modifier |
| `wpc-group-hero--neutral` | Modifier |
| `wpc-group-hero__badge-dot` | Element |
| `wpc-group-hero__identity` | Element |
| `wpc-group-hero__code` | Element |
| `wpc-group-hero__title` | Element |
| `wpc-group-hero__description` | Element |
| `wpc-group-hero__actions` | Element |
| `wpc-group-hero__aside` | Element |
| `wpc-group-hero__stats` | Element |
| `wpc-group-hero__stat` | Element |
| `…--region-{name}` | Sets the region colours (`--wpc-region`, `-text`, `-tint`) |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-border` | border-block-start, border-inline-start |
| `--wpc--color-inverse-positive` | value |
| `--wpc--color-inverse-surface` | value |
| `--wpc--color-surface` | background-color |
| `--wpc--color-text` | color |
| `--wpc--color-white` | color |
| `--wpc--font-family-display` | font-family |
| `--wpc--font-size-2x-large` | font-size |
| `--wpc--font-size-heading-large` | font-size |
| `--wpc--font-size-heading-small` | font-size |
| `--wpc--font-size-large` | font-size |
| `--wpc--font-weight-bold` | font-weight |
| `--wpc--font-weight-extrabold` | font-weight |
| `--wpc--letter-spacing-tighter` | letter-spacing |
| `--wpc--line-height-flat` | line-height |
| `--wpc--line-height-relaxed` | line-height |
| `--wpc--radius-full` | border-radius |
| `--wpc--radius-lg` | border-radius |
| `--wpc--radius-xl` | border-radius |
| `--wpc--spacing-2x-large` | gap, padding-block-end |
| `--wpc--spacing-large` | gap, padding-block-start, padding-inline, right |
| `--wpc--spacing-medium` | gap, margin-block-start |
| `--wpc--spacing-small` | gap, padding-inline |
| `--wpc--spacing-x-large` | gap, padding-block-start |
| `--wpc--spacing-x-small` | gap |

- Applies the `inverse-roles` mixin, which re-declares the colour roles for a dark surface.
- Uses the `mono-label` mixin (`--wpc--font-family-mono`, `--wpc--font-size-x-small`, `--wpc--letter-spacing-wide`).
- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).

Raw values: 1px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

Below 960px the aside is hidden (the page places the next meetup after the hero) and stats sit in two columns; above, the copy and aside sit side by side and stats share one row.

## Accessibility

- The title is the page `<h1>`; the code tile and watermark are hidden
- Inverse roles keep text at AA on the navy background

## Open questions

- The badge text colours are mixed from the region colour; check contrast for each region on the navy background.
