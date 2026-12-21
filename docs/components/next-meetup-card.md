# NextMeetupCard

The group's next meetup in full: date, title, where and when, who's going, and RSVP. Always a light card, even inside a dark section.

**Status:** complete

## When to use

- A group's next meetup in full, with RSVP
- `elevated` over the dark hero

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { NextMeetupCard } from '@/components/NextMeetupCard';
```

## Basic usage

```tsx
<NextMeetupCard date="2027-01-14" title="Site Editing & Block Themes Clinic" rsvp={rsvp} calendar={calendar} details={details} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `eyebrow` | `string` | `'Next meetup'` | The label above the date, e.g. "Next meetup" |
| `countdown` | `string` | — | How far off it is, e.g. "in 25 days" |
| `date` * | `string` | — | ISO date, e.g. "2027-01-14" |
| `title` * | `string` | — | — |
| `href` | `string` | — | The event page |
| `details` | `MeetupDetail[]` | — | Time, place and streaming lines, each with an icon |
| `attendees` | `Person[]` | — | — |
| `attendeeTotal` | `number` | — | — |
| `goingLabel` | `string` | — | e.g. "38 going · 12 online" |
| `attendeesLabel` | `string` | `'Attending'` | — |
| `rsvp` | `{ label: string; href: string }` | — | — |
| `calendar` | `{ label: string; href: string }` | — | A calendar file or link; shown as a bare icon beside the RSVP button |
| `elevated` | `boolean` | `false` | A deeper shadow, for a card over the dark hero |
| `locale` | `string` | `'en-CA'` | — |
| `headingLevel` | `keyof typeof headingLevelClasses` | `2` | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-next-meetup` | Always |
| `wpc-next-meetup--elevated` | Modifier |
| `wpc-next-meetup__head` | Element |
| `wpc-next-meetup__eyebrow` | Element |
| `wpc-next-meetup__countdown` | Element |
| `wpc-next-meetup__summary` | Element |
| `wpc-next-meetup__title` | Element |
| `wpc-next-meetup__link` | Element |
| `wpc-next-meetup__details` | Element |
| `wpc-next-meetup__detail` | Element |
| `wpc-next-meetup__detail-icon` | Element |
| `wpc-next-meetup__people` | Element |
| `wpc-next-meetup__going` | Element |
| `wpc-next-meetup__actions` | Element |
| `wpc-next-meetup__calendar` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-border` | border, border-block |
| `--wpc--color-heading` | color |
| `--wpc--color-link` | color |
| `--wpc--color-surface` | background-color |
| `--wpc--color-text` | color |
| `--wpc--color-text-muted` | color |
| `--wpc--color-text-strong` | color |
| `--wpc--font-size-2x-large` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--line-height-snug` | line-height |
| `--wpc--radius-full` | border-radius |
| `--wpc--radius-xl` | border-radius |
| `--wpc--shadow-overlay` | box-shadow |
| `--wpc--spacing-2x-small` | padding |
| `--wpc--spacing-large` | gap, padding |
| `--wpc--spacing-medium` | gap, padding-block |
| `--wpc--spacing-small` | gap |
| `--wpc--transition-fast` | transition |

- Applies the `default-roles` mixin to restore light roles inside a dark section.
- Uses the `mono-label` mixin (`--wpc--font-family-mono`, `--wpc--font-size-x-small`, `--wpc--letter-spacing-wide`).
- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).
- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 1px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

Fills its container.

## Accessibility

- An `<article>` with a real heading (h2 by default, as it follows the page h1)
- The calendar link is icon-only with a visually hidden label, and keeps a 48px hit area
- Always light: it restores the light roles inside dark sections

## Open questions

None.
