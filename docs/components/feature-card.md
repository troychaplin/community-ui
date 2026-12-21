# FeatureCard

An icon, title and short text: what happens at a group, or a link to one of its resources. A linked outline card turns into a compact row on phones.

**Status:** complete

## When to use

- "What to expect" items (`tint`)
- Local resources with a link (`outline`)

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { FeatureCard } from '@/components/FeatureCard';
```

## Basic usage

```tsx
<FeatureCard icon="wrench" title="Workshops" description="Laptops open…" />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `icon` * | `IconName` | — | — |
| `title` * | `string` | — | — |
| `description` | `string` | — | — |
| `link` | `{ label: string; href: string; external?: boolean }` | — | Makes the whole card a link, with the label shown at the bottom |
| `tone` | `'tint' \| 'outline'` | `'tint'` | `tint` for a filled card on white, `outline` for a bordered card on a tinted section |
| `headingLevel` | `keyof typeof headingLevelClasses` | `3` | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-feature-card` | Always |
| `wpc-feature-card--tint` | Modifier |
| `wpc-feature-card--outline` | Modifier |
| `wpc-feature-card--linked` | Modifier |
| `wpc-feature-card__icon` | Element |
| `wpc-feature-card__body` | Element |
| `wpc-feature-card__title` | Element |
| `wpc-feature-card__description` | Element |
| `wpc-feature-card__link` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-border` | border |
| `--wpc--color-border-hover` | border-color |
| `--wpc--color-primary` | color |
| `--wpc--color-primary-tint` | background-color |
| `--wpc--color-surface` | background-color |
| `--wpc--color-surface-tint` | background-color |
| `--wpc--color-text` | color |
| `--wpc--font-family-sans` | font-family |
| `--wpc--font-size-2x-large` | font-size |
| `--wpc--font-size-large` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-size-x-large` | font-size |
| `--wpc--letter-spacing-normal` | letter-spacing |
| `--wpc--line-height-normal` | line-height |
| `--wpc--line-height-snug` | line-height |
| `--wpc--radius-lg` | border-radius |
| `--wpc--radius-md` | border-radius |
| `--wpc--shadow-raised` | box-shadow |
| `--wpc--spacing-2x-small` | margin-block-start |
| `--wpc--spacing-large` | padding |
| `--wpc--spacing-medium` | gap, padding |
| `--wpc--spacing-small` | gap |
| `--wpc--spacing-x-small` | gap |
| `--wpc--transition-fast` | value |

- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).
- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 1px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

Fills its grid cell. Below 600px a linked `outline` card becomes a compact row with just the arrow; the link label stays for screen readers.

## Accessibility

- An `<article>` with a heading; with `link` the whole card is one tab stop
- External links say they open a new tab

## Open questions

None.
