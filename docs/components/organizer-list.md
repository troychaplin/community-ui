# OrganizerList

The rest of a group's organizing team, one row each, with a link to volunteer

**Status:** complete

## When to use

- The rest of a group's organizing team

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { OrganizerList } from '@/components/OrganizerList';
```

## Basic usage

```tsx
<OrganizerList people={people} action={{ label: "Volunteer with us", href: "/volunteer" }} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `eyebrow` | `string` | `'Organizing team'` | The card's heading, e.g. "Organizing team" |
| `people` * | `Organizer[]` | — | — |
| `action` | `{ label: string; href: string }` | — | A link under the list, e.g. "Volunteer with us" |
| `headingLevel` | `keyof typeof headingLevelClasses` | `2` | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-organizer-list` | Always |
| `wpc-organizer-list__people` | Element |
| `wpc-organizer-list__person` | Element |
| `wpc-organizer-list__who` | Element |
| `wpc-organizer-list__name` | Element |
| `wpc-organizer-list__role` | Element |
| `wpc-organizer-list__handle` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-heading` | color |
| `--wpc--color-text-muted` | color |
| `--wpc--font-size-medium` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-weight-semibold` | font-weight |
| `--wpc--spacing-2x-small` | gap |
| `--wpc--spacing-medium` | gap |

## Responsive behaviour

No changes.

## Accessibility

- A `<section>` named by its heading, with a list of people

## Open questions

None.
