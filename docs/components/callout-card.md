# CalloutCard

A short prompt with one button, rendered as a `<section>` with a heading: for example, pointing people with no group nearby to where they can start one.

**Status:** complete

## When to use

- A small side prompt next to a bigger piece of content, like "No group in your city yet?" under the Slack card on the home page
- One action only, always a link to another page
- Not for forms or several actions: use AddGroupForm, or a Section with its own content

## Design

On the home page, under the Slack card beside the add-your-group form. Not in the Kite file yet.

## Import

```tsx
import { CalloutCard } from '@/components/CalloutCard';
```

## Basic usage

```tsx
<CalloutCard
    title="No group in your city yet?"
    description="Start one. A short guide covers finding a venue, lining up speakers and running your first event."
    cta={{ label: 'Start a group', href: '/start-a-group' }}
/>
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` * | `string` | — | — |
| `description` | `string` | — | — |
| `cta` * | `{ label: string; href: string }` | — | The one button, a link to where the callout sends people |
| `headingLevel` | `keyof typeof headingLevelClasses` | `2` | Heading level of the title, to fit the page outline |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-callout-card` | Always |
| `wpc-callout-card__text` | Element |
| `wpc-callout-card__title` | Element |
| `wpc-callout-card__description` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-border` | border |
| `--wpc--color-heading` | color |
| `--wpc--color-surface` | background-color |
| `--wpc--color-text` | color |
| `--wpc--font-size-large` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--line-height-normal` | line-height |
| `--wpc--line-height-snug` | line-height |
| `--wpc--radius-xl` | border-radius |
| `--wpc--spacing-2x-small` | gap |
| `--wpc--spacing-large` | gap, padding |
| `--wpc--spacing-medium` | gap |

Reads colour roles only, so it follows its section, dark ones included.

## Responsive behaviour

No breakpoints. The button sits at the end of the line when the card has room for the text (16rem) beside it, and wraps under the text when it doesn't.

## Accessibility

- A `<section>` with a real heading, so it shows up in heading navigation; set `headingLevel` to fit the page outline. It isn't a landmark unless you name it with `aria-labelledby`
- The button is a link (`Button` with `href`), so it opens a page rather than acting in place

## Open questions

None.
