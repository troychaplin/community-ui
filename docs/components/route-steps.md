# RouteSteps

Numbered steps drawn as stations on a line: across on wide screens, down on phones

**Status:** complete

## When to use

- A short numbered path ("New here? Four stops…")
- Three to five steps read best

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { RouteSteps } from '@/components/RouteSteps';
```

## Basic usage

```tsx
<RouteSteps steps={steps} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `steps` * | `RouteStep[]` | — | In order; each step's `region` colours its station and the line to the next |
| `headingLevel` | `keyof typeof headingLevelClasses` | `3` | Heading level of each step's title |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-route-steps` | Always |
| `wpc-route-steps__step` | Element |
| `wpc-route-steps__station` | Element |
| `wpc-route-steps__body` | Element |
| `wpc-route-steps__title` | Element |
| `wpc-route-steps__description` | Element |
| `…--region-{name}` | Sets the region colours (`--wpc-region`, `-text`, `-tint`) |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-background` | background-color |
| `--wpc--color-text` | color |
| `--wpc--color-text-strong` | color |
| `--wpc--font-family-display` | font-family |
| `--wpc--font-size-2x-large` | font-size |
| `--wpc--font-size-large` | font-size |
| `--wpc--font-size-medium` | font-size |
| `--wpc--font-weight-bold` | font-weight |
| `--wpc--line-height-normal` | line-height |
| `--wpc--radius-full` | border-radius |
| `--wpc--spacing-medium` | gap |
| `--wpc--spacing-x-large` | gap, padding-block-end, width |
| `--wpc--spacing-x-small` | gap, padding-block-start |

- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).

Raw values: 3px, 5px, 6px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

A vertical line on phones and tablets; across above 960px.

## Accessibility

- An ordered list; the station numbers are decorative because the list is numbered

## Open questions

None.
