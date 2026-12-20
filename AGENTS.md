## Stack

A React component library on Vite, built and documented in Storybook 11 (`@storybook/react-vite`).
There is no app: Storybook is the only consumer in this repository.

- Design tokens live in `c2b.config.json` (prefix `wpc`). `pnpm tokens` (component2block) generates
  `src/styles/wpc-*` and `src/styles/_wpc-variables.scss`; never edit those by hand.
- Global styles are `src/styles/main.scss`, imported once by `.storybook/preview.ts`.
- Colours: the palette is `{family}-{step}` plus `white` and `black`. Components read roles
  (`--wpc--color-text`, `-heading`, `-border`, `-border-hover`, `-primary`…), never a palette step,
  for anything that should follow its section. The current values are neutral placeholders for the
  new design to replace.
- Components in `src/components/` must stay router-free: render links with `Link` from
  `src/components/LinkProvider`, never a router's own link, so the same components work in
  Storybook, c2b and any app. An app supplies its router's link through `LinkProvider`.
- Every component has a `ComponentName.stories.tsx` beside it, titled
  `Components/<Group>/<Spaced Name>` with the group from the inventory in
  `docs/components/README.md` (the sidebar sorts groups and components alphabetically through
  `storySorts` in `.storybook/main.ts`, so new ones need no sort entry). Reference static files in
  `public/` with relative paths so they resolve under the GitHub Pages base path.
- Overview pages live in `src/stories/`: `About.mdx` and the Stylebook in `src/stories/stylebook/`,
  whose components read token names and values straight from `c2b.config.json`.
- Shared prop option sets live in `src/utils/propClasses.tsx`; derive prop types from them with
  `keyof typeof`.
