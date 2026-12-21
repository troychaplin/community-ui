# AvatarStack

Overlapping initials for the people going to an event or running a group

**Status:** complete

## When to use

- Who is going to an event, or who runs a group
- `total` adds a "+N" count
- Not for a full people list; use person rows

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { AvatarStack } from '@/components/AvatarStack';
```

## Basic usage

```tsx
<AvatarStack people={attendees} total={38} label="Attending" />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `people` * | `Person[]` | — | The people to show, in order; only the first `max` get an avatar |
| `max` | `number` | `3` | How many avatars to show before the "+N" count |
| `total` | `number` | — | Everyone in the group, when more than `people` lists |
| `size` | `'small' \| 'medium'` | `'small'` | — |
| `label` | `string` | — | Names the list for screen readers, e.g. "Attending" |
| `moreLabel` | `(count: number) => string` | `(count) => `and ${count} more`` | Read by screen readers for the "+N" count |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-avatar-stack` | Always |
| `wpc-avatar-stack__avatar` | Element |
| `wpc-avatar-stack--more` | Modifier |
| `wpc-avatar-stack--small` | Modifier |
| `wpc-avatar-stack--medium` | Modifier |
| `…--region-{name}` | Sets the region colours (`--wpc-region`, `-text`, `-tint`) |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-background` | border, color |
| `--wpc--color-text-strong` | background-color |
| `--wpc--color-white` | color |
| `--wpc--font-size-x-small` | font-size |
| `--wpc--font-weight-bold` | font-weight |
| `--wpc--line-height-flat` | line-height |
| `--wpc--radius-full` | border-radius |
| `--wpc--spacing-x-small` | margin-inline-start, padding-inline-start |

- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).

Raw values: 2px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

No changes.

## Accessibility

- A labelled list; each avatar carries the full name for screen readers
- Avatars use the darker region `-text` colours so white initials pass AA

## Open questions

None.
