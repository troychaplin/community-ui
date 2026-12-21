# LanguageSwitch

Links to the current page in each language, the current one marked

**Status:** complete

## When to use

- Switch the page between English and French
- `compact` for a pill in a bar, `full` for a list of language names
- Not used by any component right now: the site is English only, and a language dropdown may replace the switch later

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { LanguageSwitch } from '@/components/LanguageSwitch';
```

## Basic usage

```tsx
<LanguageSwitch languages={languages} current="en" />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `languages` * | `Language[]` | — | — |
| `current` * | `string` | — | The code of the page's language |
| `variant` | `'compact' \| 'full'` | `'compact'` | `compact` shows the short labels in a pill, `full` the languages' names |
| `label` | `string` | `'Language'` | Names the navigation for screen readers |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-language-switch` | Always |
| `wpc-language-switch__list` | Element |
| `wpc-language-switch__link` | Element |
| `wpc-language-switch--compact` | Modifier |
| `wpc-language-switch--current` | Modifier |
| `wpc-language-switch--full` | Modifier |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-background` | color |
| `--wpc--color-surface-tint` | background-color |
| `--wpc--color-text` | color |
| `--wpc--color-text-strong` | background-color, color |
| `--wpc--font-size-medium` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-weight-normal` | font-weight |
| `--wpc--font-weight-semibold` | font-weight |
| `--wpc--line-height-flat` | line-height |
| `--wpc--radius-full` | border-radius |
| `--wpc--spacing-small` | gap, padding-inline |

- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).
- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 3px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

No changes.

## Accessibility

- A labelled `<nav>` of links with `lang`, `hreflang` and `aria-current`
- The compact labels read as the full language names

## Open questions

None.
