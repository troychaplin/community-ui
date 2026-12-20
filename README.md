# Community UI

A React component library, built and documented in [Storybook](https://storybook.js.org). Design tokens are defined in `c2b.config.json` and generated into CSS custom properties, SCSS variables and a typed JS map by [component2block](https://www.npmjs.com/package/@troychaplin/component2block).

This is a baseline: the token pipeline, global styles, the Stylebook and the tooling are in place, and the tokens hold neutral placeholder values for the new design to replace.

## Getting started

Requires Node 24 (see `.nvmrc`) and pnpm.

```bash
pnpm install
pnpm storybook
```

Storybook runs at [http://localhost:6006](http://localhost:6006).

## Scripts

| Script | What it does |
| --- | --- |
| `pnpm storybook` | Generates design tokens, then starts Storybook on port 6006 |
| `pnpm dev` | Same as `pnpm storybook` |
| `pnpm build-storybook` | Generates design tokens, then builds Storybook to `storybook-static` |
| `pnpm typecheck` | Runs TypeScript |
| `pnpm lint` | Runs ESLint |
| `pnpm tokens` | Regenerates the design tokens from `c2b.config.json` |

## Where things live

| Path | Contents |
| --- | --- |
| `c2b.config.json` | The design tokens: colours, typography, spacing, radius, shadows, breakpoints, and the base element styles |
| `src/components/` | The components, one folder each, with stories beside them. Conventions in [`docs/components/`](./docs/components/README.md) |
| `src/styles/` | Global styles (`main.scss`, `base/`) and the files component2block generates (`wpc-*`, `_wpc-variables.scss`) |
| `src/utils/` | Shared prop option sets (`propClasses.tsx`) |
| `src/stories/` | Overview pages: About and the Stylebook, which reads token names and values straight from `c2b.config.json` |
| `public/` | Static files Storybook serves |

## Design tokens

Edit `c2b.config.json`, then run `pnpm tokens` (Storybook's scripts do it on start). Never edit the generated `src/styles/wpc-*` files or `src/styles/_wpc-variables.scss` by hand.

## Storybook

Storybook deploys to GitHub Pages on every push to `main`, through `.github/workflows/deploy-storybook.yml`. Pull requests run lint, typecheck and a Storybook build through `.github/workflows/ci.yml`.
