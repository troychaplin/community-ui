# PastMeetupList

Earlier meetups as dated rows, newest first, each with its attendance and recording or slides

**Status:** complete

## When to use

- A group's earlier meetups with recordings or slides
- Newest first

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { PastMeetupList } from '@/components/PastMeetupList';
```

## Basic usage

```tsx
<PastMeetupList items={pastMeetups} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` * | `PastMeetup[]` | — | The meetups, newest first: date, title, optional link, attendance, and a recording or slides link |
| `locale` | `string` | `'en-CA'` | BCP 47 locale for the dates |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-past-meetups` | Always |
| `wpc-past-meetups__item` | Element |
| `wpc-past-meetups__date` | Element |
| `wpc-past-meetups__title` | Element |
| `wpc-past-meetups__link` | Element |
| `wpc-past-meetups__attendance` | Element |
| `wpc-past-meetups__resource` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-border` | border-block-end, border-block-start |
| `--wpc--color-heading` | color |
| `--wpc--color-link` | color |
| `--wpc--color-text-muted` | color |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-size-x-large` | font-size |
| `--wpc--font-weight-semibold` | font-weight |
| `--wpc--line-height-snug` | line-height |
| `--wpc--spacing-large` | gap, padding-block |
| `--wpc--spacing-medium` | gap |
| `--wpc--spacing-x-small` | gap |

The recording or slides link is plain text in the link colour, with its icon, so the meetup titles lead.

- Uses the `mono-label` mixin (`--wpc--font-family-mono`, `--wpc--font-size-x-small`, `--wpc--letter-spacing-wide`).
- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).
- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 1px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

One row per meetup from 600px; below, the date and title stack over the attendance and resource.

## Accessibility

- An ordered list with `<time datetime>` dates; the full date shows as a tooltip

## Open questions

None.
