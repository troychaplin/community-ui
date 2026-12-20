# StartGroupForm

The dark "start a group" proposal form. Controlled: the app owns the values and submits them.

**Status:** complete

## When to use

- The "start a group" proposal on the home page
- Controlled: the app owns `values` and sends them

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { StartGroupForm } from '@/components/StartGroupForm';
```

## Basic usage

```tsx
<StartGroupForm title="…" values={values} onChange={update} onSubmit={send} provinces={provinces} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `eyebrow` | `string` | — | — |
| `title` * | `string` | — | — |
| `description` | `string` | — | — |
| `values` * | `StartGroupValues` | — | — |
| `onChange` * | `(field: keyof StartGroupValues, value: string) => void` | — | — |
| `onSubmit` * | `(values: StartGroupValues) => void` | — | — |
| `provinces` * | `{ value: string; label: string }[]` | — | — |
| `labels` | `Partial<StartGroupLabels>` | — | — |
| `submitLabel` | `string` | `'Send proposal'` | — |
| `note` | `string` | — | Under the form, e.g. when to expect a reply |
| `headingLevel` | `keyof typeof headingLevelClasses` | `2` | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-start-group-form` | Always |
| `wpc-start-group-form__text` | Element |
| `wpc-start-group-form__eyebrow` | Element |
| `wpc-start-group-form__title` | Element |
| `wpc-start-group-form__description` | Element |
| `wpc-start-group-form__form` | Element |
| `wpc-start-group-form__wide` | Element |
| `wpc-start-group-form__footer` | Element |
| `wpc-start-group-form__note` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-inverse-surface` | value |
| `--wpc--color-inverse-surface-raised` | value |
| `--wpc--color-link` | color |
| `--wpc--color-text` | color |
| `--wpc--color-text-muted` | color |
| `--wpc--font-size-heading-small` | font-size |
| `--wpc--font-size-medium` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--line-height-normal` | line-height |
| `--wpc--radius-xl` | border-radius |
| `--wpc--spacing-medium` | gap |
| `--wpc--spacing-small` | gap |
| `--wpc--spacing-x-large` | gap, padding |
| `--wpc--spacing-x-small` | padding-block-start |

- Applies the `inverse-roles` mixin, which re-declares the colour roles for a dark surface.
- Uses the `mono-label` mixin (`--wpc--font-family-mono`, `--wpc--font-size-x-small`, `--wpc--letter-spacing-wide`).

## Responsive behaviour

One column on phones, two above 600px.

## Accessibility

- All fields labelled; name, email, city and province are required with matching `autocomplete`

## Open questions

None.
