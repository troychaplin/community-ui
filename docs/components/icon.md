# Icon

An outline icon from [Lucide](https://lucide.dev), rendered as an `<svg>` and drawn in its text colour.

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

## Available icons

Each name maps to a `lucide-react` component in the `icons` map in `Icon.tsx`:

| Name | Lucide icon |
|---|---|
| `accessibility` | `Accessibility` |
| `arrow-right` | `ArrowRight` |
| `arrow-up-right` | `ArrowUpRight` |
| `calendar-days` | `CalendarDays` |
| `calendar-plus` | `CalendarPlus` |
| `chevron-down` | `ChevronDown` |
| `chevron-right` | `ChevronRight` |
| `clock` | `Clock` |
| `code` | `Code` |
| `coffee` | `Coffee` |
| `file-text` | `FileText` |
| `globe` | `Globe` |
| `hash` | `Hash` |
| `layout-grid` | `LayoutGrid` |
| `locate-fixed` | `LocateFixed` |
| `map` | `Map` |
| `map-pin` | `MapPin` |
| `menu` | `Menu` |
| `minus` | `Minus` |
| `play` | `Play` |
| `plus` | `Plus` |
| `presentation` | `Presentation` |
| `search` | `Search` |
| `video` | `Video` |
| `wrench` | `Wrench` |
| `x` | `X` |

To add one, import it from `lucide-react` and add an entry to `icons` (`Map` is imported as `MapIcon`, so it doesn't shadow the global `Map`). `IconName` is derived from the map's keys, so the new name type-checks everywhere with no other change. Components take an `IconName`, never a Lucide import.

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` * | `IconName` | — | Which icon to draw: a key of the `icons` map (see above) |
| `size` | `number` | `20` | Width and height in pixels |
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

- Decorative by default (`aria-hidden`); pass `label` when the icon is the only content, which gives it `role="img"` and an `aria-label`
- Not focusable (`focusable="false"`), so older browsers don't add it to the tab order
- Lucide strokes in `currentColor`, so the icon takes the colour, and the contrast, of its text

## Open questions

None.
