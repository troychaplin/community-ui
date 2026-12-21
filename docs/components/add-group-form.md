# AddGroupForm

The dark "add your group" form, for organizers whose meetup isn't listed yet. Controlled: the app owns the values and submits them.

**Status:** complete

## When to use

- The "add your group" form on the home page
- Controlled: the app owns `values` and sends them
- Not for starting a new group: point people there with a [CalloutCard](./callout-card.md)

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { AddGroupForm } from '@/components/AddGroupForm';
```

## Basic usage

```tsx
<AddGroupForm
    title="Run a meetup? Put it on the map."
    values={values}
    onChange={update}
    onSubmit={send}
    provinces={provinces}
/>
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `eyebrow` | `string` | — | The small line above the title |
| `title` * | `string` | — | — |
| `description` | `string` | — | — |
| `values` * | `AddGroupValues` | — | The current field values: `groupName`, `groupUrl`, `city`, `province`, `name`, `email`, `message`. The form is controlled |
| `onChange` * | `(field: keyof AddGroupValues, value: string) => void` | — | Called with the field name and its new value on each change |
| `onSubmit` * | `(values: AddGroupValues) => void` | — | Called with all values when the form is submitted |
| `provinces` * | `{ value: string; label: string }[]` | — | The options of the province select |
| `labels` | `Partial<AddGroupLabels>` | — | Field labels and placeholders to override, e.g. for French |
| `submitLabel` | `string` | `'Add my group'` | — |
| `note` | `string` | — | Under the form, e.g. when to expect a reply |
| `headingLevel` | `keyof typeof headingLevelClasses` | `2` | Heading level of the title, to fit the page outline |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-add-group-form` | Always |
| `wpc-add-group-form__text` | Element |
| `wpc-add-group-form__eyebrow` | Element |
| `wpc-add-group-form__title` | Element |
| `wpc-add-group-form__description` | Element |
| `wpc-add-group-form__form` | Element |
| `wpc-add-group-form__wide` | Element |
| `wpc-add-group-form__footer` | Element |
| `wpc-add-group-form__note` | Element |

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

- All fields labelled; group name, city, province, name and email are required, with matching `autocomplete`
- The group link is optional and a `url` field, so phones show a URL keyboard

## Open questions

None.
