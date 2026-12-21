# Hero

The dark home page hero: header, headline, stats, search and the network map

**Status:** complete

## When to use

- The dark home page opening: header, headline, search, map

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { Hero } from '@/components/Hero';
```

## Basic usage

```tsx
<Hero header={<SiteHeader … />} title="Find your WordPress people," highlight="coast to coast." search={<SearchBar … />} media={<NetworkMap … />} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `header` | `ReactNode` | — | The SiteHeader, drawn over the hero's background |
| `eyebrow` | `ReactNode` | — | The small mono line above the title, e.g. "17 groups · 10 provinces" |
| `title` * | `ReactNode` | — | — |
| `highlight` | `ReactNode` | — | Words after the title, in the highlight colour |
| `description` | `ReactNode` | — | — |
| `stats` | `{ value: ReactNode; label: ReactNode }[]` | — | Big figures beside the description; wide screens only |
| `search` | `ReactNode` | — | Usually a SearchBar |
| `media` | `ReactNode` | — | Full-width art under the search, usually a NetworkMap. Shown on wide screens only. |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-hero` | Always |
| `wpc-hero__inner` | Element |
| `wpc-hero__intro` | Element |
| `wpc-hero__copy` | Element |
| `wpc-hero__eyebrow` | Element |
| `wpc-hero__eyebrow-dot` | Element |
| `wpc-hero__title` | Element |
| `wpc-hero__highlight` | Element |
| `wpc-hero__description` | Element |
| `wpc-hero__stats` | Element |
| `wpc-hero__media` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-accent` | background-color |
| `--wpc--color-inverse-surface` | value |
| `--wpc--color-inverse-surface-raised` | value |
| `--wpc--color-link` | color |
| `--wpc--color-text` | color |
| `--wpc--font-size-display` | font-size |
| `--wpc--font-size-large` | font-size |
| `--wpc--layout-content-size` | max-width |
| `--wpc--letter-spacing-tighter` | letter-spacing |
| `--wpc--line-height-normal` | line-height |
| `--wpc--radius-full` | border-radius |
| `--wpc--spacing-2x-large` | padding-block-end, padding-block-start |
| `--wpc--spacing-large` | gap |
| `--wpc--spacing-medium` | margin-block-start |
| `--wpc--spacing-x-large` | gap, padding-block-start |
| `--wpc--spacing-x-small` | gap, padding-block-end |

- Applies the `inverse-roles` mixin, which re-declares the colour roles for a dark surface.
- Uses the `mono-label` mixin (`--wpc--font-family-mono`, `--wpc--font-size-x-small`, `--wpc--letter-spacing-wide`).
- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).

## Responsive behaviour

Stats and map show above 960px only.

## Accessibility

- The title is the page `<h1>`
- Inverse roles keep all text at AA on the navy background

## Open questions

None.
