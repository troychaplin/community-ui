# Grid

Lays cards out in equal columns that drop to two on tablets and one on phones

**Status:** complete

## When to use

- Cards in equal columns
- `as="ul"` for a list of cards (wrap each in `li`)

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { Grid } from '@/components/Grid';
```

## Basic usage

```tsx
<Grid columns={3} as="ul">…</Grid>
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `columns` | `2 \| 3 \| 4` | — | Columns on wide screens. Tablets show two, phones one. |
| `gap` | `keyof typeof spacingClasses` | — | — |
| `as` | `'div' \| 'ul'` | — | `ul` makes a list of cards; give each child an `li` |
| `children` * | `ReactNode` | — | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-grid` | Always |
| `wpc-grid--gap-` | Modifier |
| `wpc-grid--gap-none` | Modifier |
| `wpc-grid--columns-4` | Modifier |
| `wpc-grid--columns-3` | Modifier |

## Design tokens

| Token | Used for |
|---|---|
| — | — |

## Responsive behaviour

One column on phones, two on tablets, `columns` above 960px.

## Accessibility

- `as="ul"` keeps list semantics with `role="list"`

## Open questions

None.
