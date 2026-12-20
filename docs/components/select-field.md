# SelectField

A labelled native select. Controlled: the app owns `value`.

**Status:** complete

## When to use

- A labelled native select in a form
- Controlled

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { SelectField } from '@/components/SelectField';
```

## Basic usage

```tsx
<SelectField label="Province" value={province} onChange={setProvince} options={provinces} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` * | `string` | — | — |
| `value` * | `string` | — | — |
| `onChange` * | `(value: string) => void` | — | — |
| `options` * | `{ value: string; label: string }[]` | — | — |
| `name` | `string` | — | — |
| `placeholder` | `string` | — | A first, empty option, e.g. "Choose a province" |
| `required` | `boolean` | `false` | — |
| `className` | `string` | — | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-select-field` | Always |
| `wpc-select-field__wrap` | Element |
| `wpc-select-field__select` | Element |
| `wpc-select-field__chevron` | Element |
| `wpc-select-field__label` | Element |
| `wpc-select-field__control` | Element |
| `wpc-select-field__hint` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-border-hover` | border |
| `--wpc--color-focus` | border-color |
| `--wpc--color-navy-950` | color |
| `--wpc--color-surface` | background-color |
| `--wpc--color-text` | color |
| `--wpc--color-text-muted` | border-color, color |
| `--wpc--color-text-strong` | color |
| `--wpc--font-size-medium` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-weight-medium` | font-weight |
| `--wpc--line-height-normal` | line-height |
| `--wpc--radius-md` | border-radius |
| `--wpc--spacing-medium` | padding, padding-inline-end, right |
| `--wpc--spacing-small` | padding |
| `--wpc--spacing-x-small` | gap |

- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).
- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 1px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

No changes.

## Accessibility

- A native `<select>` with a visible label
- Options keep dark text, as browsers draw the open list on white

## Open questions

None.
