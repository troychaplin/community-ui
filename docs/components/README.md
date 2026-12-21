# Components

The component plan: the conventions every component follows and the inventory of what exists.

## How to use these docs

- **One doc per component.** Each component has its own file in this folder (e.g. `button.md`), following [`_template.md`](./_template.md). The inventory links to each doc.
- **Status** moves through `planned` → `specced` → `complete`.
- **Designs** go in `docs/design/` as exports. Crops for individual docs are cut from those and saved in `docs/components/images/`.
- **Review** components in Storybook: `pnpm storybook` locally, or the deployed copy on GitHub Pages. Each component has a `ComponentName.stories.tsx` beside it.
- **Tokens** come from [`c2b.config.json`](../../c2b.config.json) (prefix `wpc`). Docs refer to tokens by role (`--wpc--color-text`, `--wpc--spacing-medium`) rather than raw values.

## Conventions

### Files

```
src/components/ComponentName/
├── ComponentName.tsx          # implementation
├── index.ts                   # barrel: export { ComponentName } and type { ComponentNameProps }
├── ComponentName.stories.tsx  # Storybook stories, titled `Components/<Group>/<Spaced Name>`
└── styles.scss                # component styles (omit if none)
docs/components/component-name.md
```

- Named exports only: the component and its `ComponentNameProps` interface. No default exports.
- **Publishing a new component:** export it, with its props type and any other public types, from [`src/index.ts`](../../src/index.ts) under its group, and add an `_Added_` entry under `## [Unreleased]` in [`CHANGELOG.mdx`](../../CHANGELOG.mdx). The per-component import (`@troychaplin/community-ui/ComponentName`) needs nothing more: the build picks up every folder with an `index.ts`, so a missing barrel drops the component from the package.
- Subcomponents attach with `Object.assign` and set an explicit `displayName` (`Card.Header`).

### Styling

- Global SCSS imported in the TSX (`import './styles.scss'`), with BEM classes prefixed `wpc-`: `wpc-block`, `wpc-block--modifier`, `wpc-block__element`.
- Every visual value comes from a `--wpc--*` token. If a value has no token, add it to `c2b.config.json` and run `pnpm tokens`. Never edit the generated files in `src/styles/c2b/`.
- Breakpoints use the generated mixins, mobile-first: `@use '../../styles/c2b/wpc-variables' as *;` then `@include above-mobile { … }` / `above-tablet` (600px / 960px, from the `viewport` tokens).
- Modifier classes for a token scale are generated from the `$wpc-spacing` and `$wpc-radius` maps, so new token steps get classes with no component edit.
- Global styles live in `src/styles/main.scss`, imported once by `.storybook/preview.ts` and by `src/index.ts` for the package's `styles.css`: modern-normalize, the generated tokens, `base/*` (focus, selection, alignment widths, `.sr-only`) and the generated base, layout and typography CSS.

### Colours

- **Palette:** literal colours named `{family}-{step}`, plus `white` and `black`. Keep a step meaning the same lightness in every family, so steps can be swapped between families. See **Overview / Stylebook / Colors**.
- **Roles** (`--wpc--color-text`, `-heading`, `-text-muted`, `-border`, `-border-hover`, `-primary`, `-accent`…) say what a colour is for and point at palette steps.
- Components read roles, not palette steps, for anything that should follow a section. A dark section re-declares the roles, and everything inside follows with no props.

### Props

- Shared option sets live in [`src/utils/propClasses.tsx`](../../src/utils/propClasses.tsx). Derive prop types from them with `keyof typeof` so the two can't drift.
- Use a discriminated union for polymorphic shapes (a Button with `href` renders a link, otherwise a `<button>`).
- Spread `...rest` onto the root element so consumers can pass ARIA and HTML attributes. Interactive components extend the underlying element's props.

### Links and client code

- Components never import a router. Links render `Link` from [`src/components/LinkProvider`](../../src/components/LinkProvider/), a plain `<a>` by default; an app hands it its router's link component through `LinkProvider`. That keeps components working in Storybook, c2b and any app. `'use client'` is the first line of any component with state, effects or context, so it can be imported from a Next.js Server Component. The build keeps the directive on every file that contains such a module, and `pnpm test:package` fails if one goes missing.
- Interactive components are controlled (`value` + `onChange`) and hold no state. A small wrapper in the story owns the state.
- Components take their user-facing strings as props with English defaults, so a consumer can pass translations.

### Code style

- `undefined`, not `''`, for a conditional `className`.
- Early returns over ternaries for branching render logic.
- No commented-out code and no `TODO` stubs.

## Inventory

Grouped as in Storybook, where each component is titled `Components/<Group>/<Name>`. Add a group as the first component that needs it lands.

### Actions

| Component | Variants / notes | Depends on | Status |
|---|---|---|---|
| [Button](./button.md) | A button, or a link styled as one when it has an `href` | Link | complete |
| [ArrowLink](./arrow-link.md) | A text link with a trailing arrow, for "View group", "All events" and the like | Icon, Link | complete |

### Cards

| Component | Variants / notes | Depends on | Status |
|---|---|---|---|
| [EventCard](./event-card.md) | An upcoming meetup: date, group, title and who's going. The whole card links to the event. | DateBadge, Chip, AvatarStack, Link | complete |
| [GroupCard](./group-card.md) | A meetup group: its station code on a dark panel crossed by its region's line, then its details. The whole card links to the group. | AvatarStack, RegionDot, Icon, Link | complete |
| [SlackCard](./slack-card.md) | An invitation to the community Slack with a preview of a channel | Button | complete |
| [CalloutCard](./callout-card.md) | A short prompt with one button, e.g. pointing people with no group nearby to where they can start one | Button, Icon | complete |
| [PostCard](./post-card.md) | A community update or news post. The whole card links to the post. | Chip, Icon, Link | complete |
| [NextMeetupCard](./next-meetup-card.md) | The group's next meetup in full: date, title, where and when, who's going, and RSVP. Always a light card, even inside a dark section. | DateBadge, AvatarStack, Button, Icon, Link | complete |
| [FeatureCard](./feature-card.md) | An icon, title and short text: what happens at a group, or a link to one of its resources. A linked outline card turns into a compact row on phones. | ArrowLink, Icon | complete |
| [ContactCard](./contact-card.md) | The group's main organizer, with a short bio and ways to reach them | Avatar, Button | complete |
| [OrganizerList](./organizer-list.md) | The rest of a group's organizing team, one row each, with a link to volunteer | Avatar, ArrowLink | complete |

### Content

| Component | Variants / notes | Depends on | Status |
|---|---|---|---|
| [RegionDot](./region-dot.md) | A decorative dot in a region's line colour. Always pair it with the region's name in text. | — | complete |
| [Chip](./chip.md) | A small uppercase label: a group code, a post category, a status | — | complete |
| [AvatarStack](./avatar-stack.md) | Overlapping initials for the people going to an event or running a group | — | complete |
| [DateBadge](./date-badge.md) | A calendar-leaf date: short month over the day | — | complete |
| [Stat](./stat.md) | A figure with its label: members, events a month, the year a group started | — | complete |
| [FaqList](./faq-list.md) | Questions that open to show their answers, built on <details> so it works without JavaScript | Icon | complete |
| [Avatar](./avatar.md) | A person's initials in a coloured circle. Decorative: always show the name beside it. | — | complete |
| [PastMeetupList](./past-meetup-list.md) | Earlier meetups as dated rows, newest first, each with its attendance and recording or slides | Icon, Link | complete |

### Forms

| Component | Variants / notes | Depends on | Status |
|---|---|---|---|
| [SearchBar](./search-bar.md) | The meetup search: a white field with "Near me" and submit buttons. One pill on wide screens, stacked on phones. Controlled: the app owns `value`. | Button, Icon | complete |
| [SegmentedControl](./segmented-control.md) | A row of toggle buttons where one is pressed, e.g. the groups' Grid / Map view. Controlled. | Icon | complete |
| [RegionFilter](./region-filter.md) | Filters the groups by province or region. Controlled: the app owns `value`. | RegionDot, Icon | complete |
| [TextField](./text-field.md) | A labelled text input or textarea. Controlled: the app owns `value`. Takes the colours of the section it sits in, so it works on light and dark forms. | — | complete |
| [SelectField](./select-field.md) | A labelled native select. Controlled: the app owns `value`. | Icon | complete |

### Layout

| Component | Variants / notes | Depends on | Status |
|---|---|---|---|
| [Section](./section.md) | A full-width page band with a colour scheme and a centred content column | — | complete |
| [Grid](./grid.md) | Lays cards out in equal columns that drop to two on tablets and one on phones | — | complete |
| [SectionHeading](./section-heading.md) | The eyebrow, title, description and optional action that open a page section | — | complete |

### Navigation

| Component | Variants / notes | Depends on | Status |
|---|---|---|---|
| [Logo](./logo.md) | The station-ring mark and site name, linking home | Link | complete |
| [LanguageSwitch](./language-switch.md) | Links to the current page in each language, the current one marked. Not used while the site is English only. | Link | complete |
| [SiteHeader](./site-header.md) | The top bar: logo, main navigation and a button, with a menu button on narrow screens. It has no background of its own, so it takes the section it sits in. | Logo, Button, Icon, Link | complete |
| [MobileMenu](./mobile-menu.md) | The full-screen navigation the SiteHeader's menu button opens on narrow screens. Controlled: the app owns `open`. | Logo, Button, Icon, Link | complete |
| [SiteFooter](./site-footer.md) | The dark site footer: a strip of region colours, the brand and link columns | Logo, Button, Link | complete |
| [Breadcrumbs](./breadcrumbs.md) | The trail from the groups directory down to the current page | Icon, Link | complete |

### Sections

| Component | Variants / notes | Depends on | Status |
|---|---|---|---|
| [NetworkMap](./network-map.md) | The transit-style map of meetup groups: region lines joining station labels. Data driven, so the same component draws any country. | RegionDot, Link | complete |
| [Hero](./hero.md) | The dark home page hero: header, headline, stats, search and the network map | Stat | complete |
| [RouteSteps](./route-steps.md) | Numbered steps drawn as stations on a line: across on wide screens, down on phones | ArrowLink | complete |
| [AddGroupForm](./add-group-form.md) | The dark "add your group" form for organizers whose meetup isn't listed. Controlled: the app owns the values and submits them. | TextField, SelectField, Button, Icon | complete |
| [GroupHero](./group-hero.md) | The dark opening of a group page: code, name, badges, actions, next meetup and key figures | Stat | complete |
| [NearbyGroups](./nearby-groups.md) | Neighbouring groups as stops on a line, with the current group marked "You are here". Each stretch of line takes the colour of its region. | Link | complete |

### Utilities

| Component | Variants / notes | Depends on | Status |
|---|---|---|---|
| LinkProvider | supplies an app's router link to every component that renders a link; plain `<a>` without one | — | complete |
| [Icon](./icon.md) | An outline icon drawn in its text colour | — | complete |
