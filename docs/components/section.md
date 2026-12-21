# Section

A full-width page band with a colour scheme and a centred content column

**Status:** complete

## When to use

- Each band of a page: tone, vertical spacing and the centred column
- `tone="inverse"` for dark bands; components inside follow the swapped roles
- Not for cards; it has no radius or border

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { Section } from '@/components/Section';
```

## Basic usage

```tsx
<Section tone="tint" aria-labelledby="groups-title">…</Section>
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `tone` | `keyof typeof sectionToneClasses` | `'default'` | `inverse` is a dark section: it re-declares the colour roles, so components inside follow |
| `spacing` | `'none' \| 'medium' \| 'large'` | `'large'` | Space above and below: `large` for page sections, `medium` for tighter ones |
| `width` | `'wide' \| 'content' \| 'full'` | `'wide'` | `wide` and `content` centre the children in the layout width; `full` leaves them edge to edge |
| `as` | `'section' \| 'div' \| 'header' \| 'footer' \| 'aside'` | `'section'` | The element to render; a `section` is a landmark only when named, e.g. with `aria-labelledby` |
| `children` * | `ReactNode` | — | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-section` | Always |
| `wpc-section--tint` | Modifier |
| `wpc-section--inverse` | Modifier |
| `wpc-section--spacing-medium` | Modifier |
| `wpc-section--spacing-large` | Modifier |
| `wpc-section__inner` | Element |
| `wpc-section--content` | Modifier |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-background` | background-color |
| `--wpc--color-inverse-surface` | background-color |
| `--wpc--color-surface-tint` | background-color |
| `--wpc--layout-content-size` | value |
| `--wpc--root-padding-left` | value |
| `--wpc--root-padding-right` | value |
| `--wpc--spacing-2x-large` | padding-block |
| `--wpc--spacing-3x-large` | padding-block |

- Applies the `inverse-roles` mixin, which re-declares the colour roles for a dark surface.

## Responsive behaviour

Spacing tokens are fluid, so bands tighten on small screens.

## Accessibility

- A `<section>` by default; name it with `aria-labelledby`
- `inverse` swaps every colour role so contrast holds on the dark background

## Open questions

None.
