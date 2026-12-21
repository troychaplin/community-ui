# TextField

A labelled text input or textarea. Controlled: the app owns `value`. Takes the colours of the section it sits in, so it works on light and dark forms.

**Status:** complete

## When to use

- A labelled text input or textarea in a form
- Controlled

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { TextField } from '@/components/TextField';
```

## Basic usage

```tsx
<TextField label="Your name" value={name} onChange={setName} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` * | `string` | — | — |
| `value` * | `string` | — | — |
| `onChange` * | `(value: string) => void` | — | — |
| `name` | `string` | — | — |
| `type` | `'text' \| 'email' \| 'tel' \| 'url' \| 'search'` | `'text'` | — |
| `placeholder` | `string` | — | — |
| `multiline` | `boolean` | `false` | A textarea instead of a single line |
| `rows` | `number` | `4` | Visible lines when `multiline` |
| `required` | `boolean` | `false` | — |
| `autoComplete` | `string` | — | — |
| `hint` | `string` | — | Help text under the field |
| `className` | `string` | — | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-field` | Always |
| `wpc-field__label` | Element |
| `wpc-field__control` | Element |
| `wpc-field__hint` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-border-hover` | border |
| `--wpc--color-focus` | border-color |
| `--wpc--color-surface` | background-color |
| `--wpc--color-text` | color |
| `--wpc--color-text-muted` | border-color, color |
| `--wpc--color-text-strong` | color |
| `--wpc--font-size-medium` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-weight-medium` | font-weight |
| `--wpc--line-height-normal` | line-height |
| `--wpc--radius-md` | border-radius |
| `--wpc--spacing-medium` | padding |
| `--wpc--spacing-small` | padding |
| `--wpc--spacing-x-small` | gap |

- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).
- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 1px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

No changes.

## Accessibility

- A visible `<label>`; `hint` is linked with `aria-describedby`
- Follows section roles, so it works on dark forms

## Open questions

None.
