# SearchBar

The meetup search: a white field with "Near me" and submit buttons. One pill on wide screens, stacked on phones. Controlled: the app owns `value`.

**Status:** complete

## When to use

- The meetup search in the hero
- Controlled: the app owns `value` and handles `onSubmit`

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { SearchBar } from '@/components/SearchBar';
```

## Basic usage

```tsx
<SearchBar value={query} onChange={setQuery} onSubmit={search} onNearMe={locate} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` * | `string` | — | — |
| `onChange` * | `(value: string) => void` | — | — |
| `onSubmit` * | `(value: string) => void` | — | Called with the query when the form is submitted |
| `onNearMe` | `() => void` | — | Shows the "Near me" button; called when it is pressed |
| `label` | `string` | `'Search meetups'` | The field's accessible name |
| `placeholder` | `string` | `'City, province or postal code'` | — |
| `submitLabel` | `string` | `'Find meetups'` | — |
| `nearMeLabel` | `string` | `'Near me'` | Text of the "Near me" button, which shows only with `onNearMe` |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-search-bar` | Always |
| `wpc-search-bar__field` | Element |
| `wpc-search-bar__input` | Element |
| `wpc-search-bar__actions` | Element |
| `wpc-search-bar__submit` | Element |
| `wpc-search-bar__near-me` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-surface` | background-color |
| `--wpc--color-text-muted` | color |
| `--wpc--color-text-strong` | color |
| `--wpc--font-size-large` | font-size |
| `--wpc--radius-full` | border-radius |
| `--wpc--shadow-overlay` | box-shadow |
| `--wpc--spacing-large` | padding-inline |
| `--wpc--spacing-small` | gap |
| `--wpc--spacing-x-small` | gap, padding |

- Applies the `default-roles` mixin to restore light roles inside a dark section.
- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).
- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

## Responsive behaviour

One white pill above 600px; on phones the field sits above the buttons.

## Accessibility

- `role="search"` form with a visually hidden label
- The field keeps light roles inside dark sections so text stays readable

## Open questions

None.
