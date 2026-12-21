# Avatar

A person's initials in a coloured circle. Decorative: always show the name beside it.

**Status:** complete

## When to use

- A person beside their name: organizers, contacts
- Not for a group of people; use AvatarStack

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { Avatar } from '@/components/Avatar';
```

## Basic usage

```tsx
<Avatar name="Elena Rostova" region="ontario" size="large" />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` * | `string` | — | The person's name; their initials are worked out from it |
| `initials` | `string` | — | Two letters, when the worked-out initials are wrong |
| `region` | `Region` | — | Colours the avatar with the region's darker text colour |
| `size` | `'small' \| 'medium' \| 'large'` | — | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-avatar` | Always |
| `wpc-avatar--small` | Modifier |
| `wpc-avatar--medium` | Modifier |
| `wpc-avatar--large` | Modifier |
| `…--region-{name}` | Sets the region colours (`--wpc-region`, `-text`, `-tint`) |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-primary` | background-color |
| `--wpc--color-white` | color |
| `--wpc--font-size-medium` | font-size |
| `--wpc--font-size-small` | font-size |
| `--wpc--font-size-x-small` | font-size |
| `--wpc--font-weight-bold` | font-weight |
| `--wpc--line-height-flat` | line-height |
| `--wpc--radius-full` | border-radius |

- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).

## Responsive behaviour

No changes.

## Accessibility

- Hidden from assistive tech: always show the name beside it
- Uses the darker region `-text` colours so white initials pass AA

## Open questions

None.
