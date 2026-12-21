# ContactCard

The group's main organizer, with a short bio and ways to reach them

**Status:** complete

## When to use

- A group's main organizer with ways to reach them

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { ContactCard } from '@/components/ContactCard';
```

## Basic usage

```tsx
<ContactCard name="Elena Rostova" role="Lead Organizer & Liaison" actions={actions} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `eyebrow` | `string` | `'Primary contact'` | The card's heading, e.g. "Primary contact" |
| `name` * | `string` | — | — |
| `initials` | `string` | — | — |
| `region` | `Region` | — | — |
| `role` | `string` | — | e.g. "Lead Organizer & Liaison" |
| `handle` | `string` | — | e.g. "@elena on Slack" |
| `bio` | `string` | — | — |
| `actions` | `{ label: string; href: string }[]` | — | One or two ways to get in touch. The first is the main action. |
| `headingLevel` | `keyof typeof headingLevelClasses` | `2` | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-contact-card` | Always |
| `wpc-contact-card__eyebrow` | Element |
| `wpc-contact-card__person` | Element |
| `wpc-contact-card__who` | Element |
| `wpc-contact-card__name` | Element |
| `wpc-contact-card__role` | Element |
| `wpc-contact-card__handle` | Element |
| `wpc-contact-card__bio` | Element |
| `wpc-contact-card__actions` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-border` | border |
| `--wpc--color-heading` | color |
| `--wpc--color-link` | color |
| `--wpc--color-surface` | background-color |
| `--wpc--color-text` | color |
| `--wpc--color-text-muted` | color |
| `--wpc--font-size-large` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-weight-medium` | font-weight |
| `--wpc--font-weight-semibold` | font-weight |
| `--wpc--letter-spacing-wider` | letter-spacing |
| `--wpc--line-height-normal` | line-height |
| `--wpc--radius-lg` | border-radius |
| `--wpc--spacing-2x-small` | gap, padding |
| `--wpc--spacing-large` | padding |
| `--wpc--spacing-medium` | gap |
| `--wpc--spacing-x-small` | gap |

- Uses the `mono-label` mixin (`--wpc--font-family-mono`, `--wpc--font-size-x-small`, `--wpc--letter-spacing-wide`).

Raw values: 1px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

The two buttons wrap onto two lines in a narrow column.

## Accessibility

- A `<section>` named by its heading ("Primary contact", h2 by default)

## Open questions

None.
