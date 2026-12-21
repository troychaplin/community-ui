# SlackCard

An invitation to the community Slack with a preview of a channel

**Status:** complete

## When to use

- Invite people to the community Slack with a channel preview

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { SlackCard } from '@/components/SlackCard';
```

## Basic usage

```tsx
<SlackCard {...slackCard} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `eyebrow` | `string` | — | The small line above the title |
| `title` * | `string` | — | — |
| `description` | `string` | — | — |
| `channel` * | `string` | — | The channel the preview shows, e.g. "# yow-ottawa" |
| `messages` * | `ChatMessage[]` | — | The messages in the chat preview, in the order shown |
| `cta` * | `{ label: string; href: string }` | — | — |
| `previewLabel` | `string` | `'Recent messages'` | Read by screen readers before the chat preview |
| `headingLevel` | `keyof typeof headingLevelClasses` | `2` | Heading level of the title, to fit the page outline |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-slack-card` | Always |
| `wpc-slack-card__text` | Element |
| `wpc-slack-card__eyebrow` | Element |
| `wpc-slack-card__title` | Element |
| `wpc-slack-card__description` | Element |
| `wpc-slack-card__preview` | Element |
| `wpc-slack-card__channel` | Element |
| `wpc-slack-card__messages` | Element |
| `wpc-slack-card__message` | Element |
| `wpc-slack-card__avatar` | Element |
| `wpc-slack-card__author` | Element |
| `wpc-slack-card__time` | Element |
| `wpc-slack-card__body` | Element |
| `wpc-slack-card__cta` | Element |
| `…--region-{name}` | Sets the region colours (`--wpc-region`, `-text`, `-tint`) |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-link` | color |
| `--wpc--color-primary-tint` | background-color |
| `--wpc--color-surface` | background-color |
| `--wpc--color-text` | color |
| `--wpc--color-text-muted` | color |
| `--wpc--color-text-strong` | color |
| `--wpc--color-white` | color |
| `--wpc--font-size-heading-small` | font-size |
| `--wpc--font-size-medium` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-size-x-small` | font-size |
| `--wpc--font-weight-bold` | font-weight |
| `--wpc--font-weight-normal` | font-weight |
| `--wpc--line-height-normal` | line-height |
| `--wpc--radius-lg` | border-radius |
| `--wpc--radius-md` | border-radius |
| `--wpc--radius-xl` | border-radius |
| `--wpc--shadow-raised` | box-shadow |
| `--wpc--spacing-large` | padding |
| `--wpc--spacing-medium` | gap |
| `--wpc--spacing-small` | gap |
| `--wpc--spacing-x-large` | gap, padding |

- Uses the `mono-label` mixin (`--wpc--font-family-mono`, `--wpc--font-size-x-small`, `--wpc--letter-spacing-wide`).
- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).

## Responsive behaviour

The button stretches on phones.

## Accessibility

- The preview is a `<figure>` captioned with the channel name

## Open questions

None.
