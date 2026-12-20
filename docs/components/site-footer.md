# SiteFooter

The dark site footer: a strip of region colours, the brand, link columns and the language list

**Status:** complete

## When to use

- The footer of every page

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { SiteFooter } from '@/components/SiteFooter';
```

## Basic usage

```tsx
<SiteFooter {...siteFooter} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `logo` | `ReactNode` | `<Logo size="medium" />` | — |
| `description` | `string` | — | — |
| `cta` | `{ label: string; href: string }` | — | — |
| `columns` * | `FooterColumn[]` | — | — |
| `languages` * | `Language[]` | — | — |
| `currentLanguage` * | `string` | — | — |
| `languageLabel` | `string` | `'Language'` | — |
| `legal` * | `string` | — | The copyright line |
| `note` | `string` | — | A second line at the end of the bottom bar |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-site-footer` | Always |
| `wpc-site-footer__stripe` | Element |
| `wpc-site-footer__band` | Element |
| `wpc-site-footer__inner` | Element |
| `wpc-site-footer__main` | Element |
| `wpc-site-footer__brand` | Element |
| `wpc-site-footer__description` | Element |
| `wpc-site-footer__columns` | Element |
| `wpc-site-footer__column` | Element |
| `wpc-site-footer__heading` | Element |
| `wpc-site-footer__links` | Element |
| `wpc-site-footer__link` | Element |
| `wpc-site-footer__bottom` | Element |
| `…--region-{name}` | Sets the region colours (`--wpc-region`, `-text`, `-tint`) |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-border` | border-top |
| `--wpc--color-inverse-surface` | background-color |
| `--wpc--color-text` | color |
| `--wpc--color-text-muted` | color |
| `--wpc--color-text-strong` | color |
| `--wpc--font-size-medium` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--layout-content-size` | max-width |
| `--wpc--line-height-relaxed` | line-height |
| `--wpc--spacing-2x-large` | gap, padding-block |
| `--wpc--spacing-large` | gap, padding-block-start |
| `--wpc--spacing-medium` | gap |
| `--wpc--spacing-small` | gap |
| `--wpc--spacing-x-large` | gap, padding-block |
| `--wpc--spacing-x-small` | gap |

- Applies the `inverse-roles` mixin, which re-declares the colour roles for a dark surface.
- Uses the `mono-label` mixin (`--wpc--font-family-mono`, `--wpc--font-size-x-small`, `--wpc--letter-spacing-wide`).
- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 1px, 6px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

Columns in two rows on phones; one row beside the brand above 960px.

## Accessibility

- Each column is a labelled `<nav>`
- Inverse roles keep text at AA

## Open questions

None.
