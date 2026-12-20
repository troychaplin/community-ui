# SiteHeader

The top bar: logo, main navigation and language switch, with a menu button on narrow screens. It has no background of its own, so it takes the section it sits in.

**Status:** complete

## When to use

- The top bar of every page
- Pair with MobileMenu for phones

## Design

From the Kite file: the **Home** and **Home — Phone** frames (WP Community designs). Crops to be added under `docs/components/images/`.

## Import

```tsx
import { SiteHeader } from '@/components/SiteHeader';
```

## Basic usage

```tsx
<SiteHeader links={links} languages={languages} currentLanguage="en" onMenuToggle={open} menuId="site-menu" />
```

## Props

`*` required. Unlisted HTML attributes spread onto the root element where the props extend one.

| Prop | Type | Default | Description |
|---|---|---|---|
| `logo` | `ReactNode` | `<Logo />` | Defaults to the WP Community Logo |
| `links` * | `NavLink[]` | — | — |
| `languages` * | `Language[]` | — | — |
| `currentLanguage` * | `string` | — | — |
| `cta` | `{ label: string; href: string }` | — | The button at the end of the bar on wide screens |
| `menuOpen` | `boolean` | `false` | Whether the MobileMenu this header opens is open |
| `onMenuToggle` | `() => void` | — | Called by the menu button on narrow screens |
| `menuId` | `string` | — | The id of the MobileMenu, for aria-controls |
| `menuLabel` | `string` | `'Menu'` | — |
| `navLabel` | `string` | `'Main'` | — |

## CSS classes

| Class | When applied |
|---|---|
| `wpc-site-header` | Always |
| `wpc-site-header__inner` | Element |
| `wpc-site-header__nav` | Element |
| `wpc-site-header__links` | Element |
| `wpc-site-header__link` | Element |
| `wpc-site-header--current` | Modifier |
| `wpc-site-header__end` | Element |
| `wpc-site-header__cta` | Element |
| `wpc-site-header__menu-button` | Element |

## Design tokens

| Token | Used for |
|---|---|
| `--wpc--color-accent` | text-decoration-color |
| `--wpc--color-border` | background-color |
| `--wpc--color-surface-tint` | background-color |
| `--wpc--color-text` | color |
| `--wpc--color-text-strong` | color |
| `--wpc--font-size-medium` | font-size |
| `--wpc--radius-full` | border-radius |
| `--wpc--spacing-large` | gap |
| `--wpc--spacing-small` | gap |
| `--wpc--spacing-x-large` | gap |
| `--wpc--z-100` | z-index |

- Control sizes use `step()`, multiples of `--wpc--spacing-medium` (e.g. `step(3)` = 48px).
- Focus uses the `focus-ring` mixin (`--wpc--color-focus`).

Raw values: 2px for hairlines, stroke and border widths, which have no token.

## Responsive behaviour

Below 960px the links and CTA hide and the menu button shows.

## Accessibility

- A labelled `<nav>`; the current page has `aria-current="page"`
- The menu button reports `aria-expanded` and points at the menu with `aria-controls`

## Open questions

None.
