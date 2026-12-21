# SectionHeading

The eyebrow, title, description and optional action that open a page section

**Status:** complete

## When to use

- Open a page section with eyebrow, title, description and an action
- Not for card titles

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { SectionHeading } from '@/components/SectionHeading';
```

## Basic usage

```tsx
<SectionHeading eyebrow="Departures" title="Upcoming meetups" action={<ArrowLink href="/events">All events</ArrowLink>} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `eyebrow` | `ReactNode` | — | The small label above the title |
| `title` * | `ReactNode` | — | — |
| `description` | `ReactNode` | — | — |
| `action` | `ReactNode` | — | Sits at the end of the row on wide screens: an ArrowLink, a toggle |
| `level` | `keyof typeof headingLevelClasses` | `2` | Heading level of the title, to fit the page outline |
| `titleId` | `string` | — | Gives the heading an id, for a section's aria-labelledby |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-section-heading` | Always |
| `wpc-section-heading__text` | Element |
| `wpc-section-heading__eyebrow` | Element |
| `wpc-section-heading__title` | Element |
| `wpc-section-heading--h2` | Modifier |
| `wpc-section-heading--h3` | Modifier |
| `wpc-section-heading__description` | Element |
| `wpc-section-heading__action` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-link` | color |
| `--wpc--color-text` | color |
| `--wpc--font-size-heading-medium` | font-size |
| `--wpc--font-size-heading-small` | font-size |
| `--wpc--font-size-large` | font-size |
| `--wpc--layout-content-size` | max-width |
| `--wpc--line-height-normal` | line-height |
| `--wpc--spacing-large` | gap |
| `--wpc--spacing-small` | gap |

- Uses the `mono-label` mixin (`--wpc--font-family-mono`, `--wpc--font-size-x-small`, `--wpc--letter-spacing-wide`).

## Responsive behaviour

The action drops under the text on phones.

## Accessibility

- Real heading element (`level`, default h2); `titleId` lets a Section name itself by it

## Open questions

None.
