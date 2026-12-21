## Stack

A React component library on Vite, built and documented in Storybook 11 (`@storybook/react-vite`)
and published to npm as `@troychaplin/community-ui`. There is no app: Storybook is the only
consumer in this repository.

- Design tokens live in `c2b.config.json` (prefix `wpc`). `pnpm tokens` (component2block) generates
  `src/styles/c2b/` and `public/fonts.css`; never edit those by hand, and commit them (CI checks).
- Fonts are self-hosted: the woff2 files and their licenses are in `public/fonts/<family>/`, declared
  as `fontFace` entries in `c2b.config.json`. component2block writes the `@font-face` rules and copies
  the files into the package.
- Global styles are `src/styles/main.scss`, imported once by `.storybook/preview.ts` and by
  `src/index.ts`.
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

## Package and releases

- `src/index.ts` is the root entry: export every new component and its public types there, under
  its group. Per-component imports (`@troychaplin/community-ui/Button`) come from every
  `src/components/<Name>/` folder with an `index.ts`, with no config change.
- `'use client'` is the first line of any component that uses state, effects or context.
  `scripts/vite-use-client.ts` keeps it on each built file that contains such a module.
- Add each change as a list item under `## [Unreleased]` in `CHANGELOG.mdx`, starting with
  `_Added_`, `_Changed_`, `_Fixed_`, `_Removed_`, `_Deprecated_`, `_Breaking_` or `_Security_`.
- `pnpm build` writes the package to `dist/`; `pnpm test` (the package test and size budgets) runs
  against that build. Before pushing: `pnpm lint && pnpm typecheck && pnpm build && pnpm test`.
- `pnpm release <version>` on a clean `main` moves the changelog entries into the release, bumps the
  version, builds, tests, commits and tags. Pushing the tag runs `.github/workflows/publish.yml`,
  which publishes through npm trusted publishing.
