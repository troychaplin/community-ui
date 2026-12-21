# EventCard

An upcoming meetup: date, group, title and who's going. The whole card links to the event.

**Status:** complete

## When to use

- An upcoming meetup in a grid or row
- Not for past events

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { EventCard } from '@/components/EventCard';
```

## Basic usage

```tsx
<EventCard {...event} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `href` * | `string` | — | — |
| `title` * | `string` | — | — |
| `date` * | `string` | — | ISO date, e.g. "2027-01-08" |
| `timeLabel` * | `string` | — | The local day and time as it should read, e.g. "Thu · 6:30 p.m." |
| `group` * | `{ code: string; name: string; region: Region }` | — | The hosting group, shown as a chip: "{code} · {name}" in the region's colours |
| `attendees` | `Person[]` | — | People to show as avatars; leave out to hide the avatars |
| `attendeeTotal` | `number` | — | Everyone attending, when `attendees` lists only some; sets the "+N" count |
| `goingLabel` | `string` | — | e.g. "46 going" or "57 inscrits" |
| `attendeesLabel` | `string` | `'Attending'` | Names the avatar list for screen readers |
| `locale` | `string` | `'en-CA'` | BCP 47 locale for the date badge, e.g. "fr-CA" |
| `headingLevel` | `keyof typeof headingLevelClasses` | `3` | Heading level of the title, to fit the page outline |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-event-card` | Always |
| `wpc-event-card__when` | Element |
| `wpc-event-card__meta` | Element |
| `wpc-event-card__time` | Element |
| `wpc-event-card__title` | Element |
| `wpc-event-card__link` | Element |
| `wpc-event-card__footer` | Element |
| `wpc-event-card__going` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-border` | border |
| `--wpc--color-border-hover` | border-color |
| `--wpc--color-heading` | color |
| `--wpc--color-surface` | background-color |
| `--wpc--color-text-muted` | color |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-size-x-large` | font-size |
| `--wpc--line-height-snug` | line-height |
| `--wpc--radius-lg` | border-radius |
| `--wpc--shadow-raised` | box-shadow |
| `--wpc--spacing-large` | padding |
| `--wpc--spacing-medium` | gap |
| `--wpc--spacing-small` | gap |
| `--wpc--spacing-x-small` | gap, margin-block-start |
| `--wpc--transition-fast` | value |

- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 1px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

Fills its grid cell, so every card in a row is as tall as the tallest, with the footer at the bottom.

## Accessibility

- An `<article>`; the title link covers the card so it is one tab stop
- Focus outlines the whole card

## Open questions

None.
