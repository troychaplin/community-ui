# MobileMenu

The full-screen navigation the SiteHeader's menu button opens on narrow screens. Controlled: the app owns `open`.

**Status:** complete

## When to use

- The full-screen navigation on phones, opened by SiteHeader
- Controlled: the app owns `open`

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { MobileMenu } from '@/components/MobileMenu';
```

## Basic usage

```tsx
<MobileMenu open={open} onClose={close} links={links} />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` * | `boolean` | — | — |
| `onClose` * | `() => void` | — | Called by the close button and the Escape key |
| `id` | `string` | — | Matches the SiteHeader's menuId |
| `logo` | `ReactNode` | `<Logo />` | — |
| `links` * | `NavLink[]` | — | — |
| `cta` | `{ label: string; href: string }` | — | The full-width button at the bottom of the menu |
| `closeLabel` | `string` | `'Close menu'` | The close button's accessible name |
| `navLabel` | `string` | `'Main'` | Names the dialog and its navigation for screen readers |
| `className` | `string` | — | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-mobile-menu` | Always |
| `wpc-mobile-menu__bar` | Element |
| `wpc-mobile-menu__close` | Element |
| `wpc-mobile-menu__nav` | Element |
| `wpc-mobile-menu__links` | Element |
| `wpc-mobile-menu__link` | Element |
| `wpc-mobile-menu__footer` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-accent` | color |
| `--wpc--color-border` | border-top |
| `--wpc--color-inverse-surface` | value |
| `--wpc--color-inverse-surface-raised` | value |
| `--wpc--color-surface-tint` | background-color |
| `--wpc--color-text-muted` | color |
| `--wpc--color-text-strong` | color |
| `--wpc--radius-full` | border-radius |
| `--wpc--spacing-large` | padding-block |
| `--wpc--spacing-medium` | padding-block |
| `--wpc--spacing-small` | gap |
| `--wpc--spacing-x-large` | padding-block, padding-block-start |
| `--wpc--z-500` | z-index |

- Applies the `inverse-roles` mixin, which re-declares the colour roles for a dark surface.
- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).
- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 1px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

Meant for narrow screens; nothing stops it opening wider.

## Accessibility

- `role="dialog"` with `aria-modal`; focus moves to the close button and Escape closes it
- Focus stays inside the menu while it's open: Tab from the last control wraps to the first, and Shift+Tab from the first wraps to the last
- On close, focus returns to the menu button that opened it (the control whose `aria-controls` names the menu's `id`), or to whatever had focus before the menu opened. Pass the same `id` as the SiteHeader's `menuId` so the menu can find its button

## Open questions

None.
