# FaqList

Questions that open to show their answers, built on <details> so it works without JavaScript

**Status:** complete

## When to use

- Questions and answers on the FAQ page
- Not for navigation

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { FaqList } from '@/components/FaqList';
```

## Basic usage

```tsx
<FaqList items={faqs} defaultOpen={[0]} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` * | `FaqItem[]` | — | The questions and answers, each a collapsible `details` element |
| `defaultOpen` | `number[]` | — | The indexes of the items open at first |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-faq-list` | Always |
| `wpc-faq-list__item` | Element |
| `wpc-faq-list__question` | Element |
| `wpc-faq-list__icon--open` | Element |
| `wpc-faq-list__icon--closed` | Element |
| `wpc-faq-list__answer` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-border` | border-bottom, border-top |
| `--wpc--color-text` | color |
| `--wpc--color-text-strong` | color |
| `--wpc--font-size-large` | font-size |
| `--wpc--font-size-medium` | font-size |
| `--wpc--font-weight-semibold` | font-weight |
| `--wpc--layout-content-size` | max-width |
| `--wpc--line-height-relaxed` | line-height |
| `--wpc--spacing-large` | padding-block, padding-block-end |
| `--wpc--spacing-medium` | gap |

- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 1px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

No changes.

## Accessibility

- Native `<details>`/`<summary>`: keyboard and screen reader support with no script

## Open questions

None.
