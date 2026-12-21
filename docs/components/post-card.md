# PostCard

A community update or news post. The whole card links to the post.

**Status:** complete

## When to use

- A community update or news post in a grid

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { PostCard } from '@/components/PostCard';
```

## Basic usage

```tsx
<PostCard {...post} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `href` * | `string` | — | — |
| `tag` * | `string` | — | The category, e.g. "Recap" |
| `tagRegion` | `Region` | — | Colours the tag |
| `date` * | `string` | — | ISO date, e.g. "2026-12-12" |
| `title` * | `string` | — | — |
| `excerpt` | `string` | — | — |
| `linkLabel` | `string` | `'Read more'` | The "Read more" text under the excerpt. Visual only: the title is the link |
| `locale` | `string` | `'en-CA'` | BCP 47 locale for the date, e.g. "fr-CA" |
| `headingLevel` | `keyof typeof headingLevelClasses` | `3` | Heading level of the title, to fit the page outline |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-post-card` | Always |
| `wpc-post-card__meta` | Element |
| `wpc-post-card__date` | Element |
| `wpc-post-card__title` | Element |
| `wpc-post-card__link` | Element |
| `wpc-post-card__excerpt` | Element |
| `wpc-post-card__cta` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-border` | border |
| `--wpc--color-border-hover` | border-color |
| `--wpc--color-heading` | color |
| `--wpc--color-link` | color |
| `--wpc--color-surface` | background-color |
| `--wpc--color-text` | color |
| `--wpc--color-text-muted` | color |
| `--wpc--font-size-2x-large` | font-size |
| `--wpc--font-size-medium` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-weight-semibold` | font-weight |
| `--wpc--line-height-normal` | line-height |
| `--wpc--line-height-snug` | line-height |
| `--wpc--radius-lg` | border-radius |
| `--wpc--shadow-raised` | box-shadow |
| `--wpc--spacing-2x-small` | gap |
| `--wpc--spacing-small` | gap |
| `--wpc--spacing-x-large` | padding |
| `--wpc--transition-fast` | value |

- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 1px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

Fills its grid cell.

## Accessibility

- An `<article>` with a `<time>`; the title link covers the card

## Open questions

None.
