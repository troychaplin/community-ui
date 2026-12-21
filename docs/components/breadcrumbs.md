# Breadcrumbs

The trail from the groups directory down to the current page

**Status:** complete

## When to use

- The trail above a group page title: Meetups › Ontario › Ottawa
- Leave `href` off the last item, the current page

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { Breadcrumbs } from '@/components/Breadcrumbs';
```

## Basic usage

```tsx
<Breadcrumbs items={[{ label: "Meetups", href: "/groups" }, { label: "Ottawa" }]} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` * | `BreadcrumbItem[]` | — | — |
| `label` | `string` | — | Names the navigation for screen readers |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-breadcrumbs` | Always |
| `wpc-breadcrumbs__list` | Element |
| `wpc-breadcrumbs__item` | Element |
| `wpc-breadcrumbs__link` | Element |
| `wpc-breadcrumbs__label` | Element |
| `wpc-breadcrumbs--current` | Modifier |
| `wpc-breadcrumbs__separator` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-text-muted` | color |
| `--wpc--color-text-strong` | color |
| `--wpc--font-size-small` | font-size |
| `--wpc--spacing-x-small` | gap |

- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

## Responsive behaviour

Wraps onto a second line when it runs out of room.

## Accessibility

- A labelled `<nav>` with an ordered list
- The last item has `aria-current="page"`; separators are hidden

## Open questions

None.
