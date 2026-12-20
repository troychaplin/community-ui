# Icon

An outline icon drawn in its text colour

**Status:** complete

## When to use

- Show a small symbol beside text: arrows, search, menu
- Inside Button, ArrowLink and controls
- Not for logos or illustrations

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { Icon } from '@/components/Icon';
```

## Basic usage

```tsx
<Icon name="arrow-right" size={16} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` * | `IconName` | — | Which icon to draw |
| `size` | `number` | — | Width and height in pixels |
| `label` | `string` | — | Accessible name. Without one the icon is decorative and hidden from assistive tech. |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-icon` | Always |

## Design tokens

| Token | Used for |
|---|---|
| — | — |

## Responsive behaviour

No changes.

## Accessibility

- Decorative by default (`aria-hidden`); pass `label` when the icon is the only content
- Drawn in `currentColor`, so it meets the contrast of its text

## Open questions

None.
