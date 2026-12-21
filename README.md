# Community UI

A React component library for community sites, built and documented in [Storybook](https://troychaplin.github.io/community-ui/) and published to npm as `@troychaplin/community-ui`. Design tokens are defined in `c2b.config.json` and generated into CSS custom properties, SCSS variables and a typed JS map by [component2block](https://www.npmjs.com/package/@troychaplin/component2block).

## Installation

```bash
pnpm add @troychaplin/community-ui
```

React and React DOM are peer dependencies: React 18 or 19.

Import the stylesheet once, near the top of your app:

```tsx
import '@troychaplin/community-ui/styles.css';
```

It holds the design tokens, base element styles, layout classes, every component's CSS, and the `@font-face` rules for Geist, Geist Mono and Bricolage Grotesque. The font files ship with the package, and your bundler picks them up from the stylesheet. Components don't import any CSS themselves, so this import is required.

Then use the components:

```tsx
import { Button, Section, SectionHeading } from '@troychaplin/community-ui';

export function Page() {
    return (
        <Section>
            <SectionHeading title="Find a meetup near you" />
            <Button href="/groups">Browse groups</Button>
        </Section>
    );
}
```

Each component can also be imported on its own, e.g. `@troychaplin/community-ui/Button`.

### Routing

Components render links through `LinkProvider`, a plain `<a>` by default. Wrap your app in it to route those links through your router's link component. In the Next.js App Router, a Server Component can't pass a function such as `Link` to a Client Component, so put the provider in a client file and render it from the root layout:

```tsx
// app/providers.tsx
'use client';

import Link from 'next/link';
import { LinkProvider } from '@troychaplin/community-ui';

export function Providers({ children }: { children: React.ReactNode }) {
    return <LinkProvider component={Link}>{children}</LinkProvider>;
}
```

Components that use state, effects or context start with `'use client'`, so any component can be imported from a Server Component.

### Individual stylesheets

Each layer of `styles.css`, and each component's CSS, is also published on its own:

```tsx
import '@troychaplin/community-ui/tokens.css';
import '@troychaplin/community-ui/base-styles.css';
import '@troychaplin/community-ui/layout.css';
import '@troychaplin/community-ui/typography.css';
import '@troychaplin/community-ui/fonts.css';
import '@troychaplin/community-ui/Button.css';
```

These leave out the global styles (normalize, focus rings, selection colours, alignment widths), which only ship in `styles.css`. Component CSS reads the `--wpc--*` custom properties, so load `tokens.css` wherever you load a component's CSS. `Button.scss` is the same compiled CSS under a `.scss` name, for setups that only import SCSS.

The token values are also available in JavaScript from `@troychaplin/community-ui/tokens` (`wpcTokens`, `wpcTokenKeys`).

## Development

Requires Node 24 (see `.nvmrc`) and pnpm.

```bash
pnpm install
pnpm storybook
```

Storybook runs at [http://localhost:6006](http://localhost:6006).

| Script | What it does |
| --- | --- |
| `pnpm storybook` | Generates design tokens, then starts Storybook on port 6006 |
| `pnpm dev` | Same as `pnpm storybook` |
| `pnpm build-storybook` | Generates design tokens, then builds Storybook to `storybook-static` |
| `pnpm build` | Builds the npm package to `dist/` |
| `pnpm test` | Checks the built package: imports, styles, fonts, types and size budgets. Run after `pnpm build` |
| `pnpm typecheck` | Runs TypeScript |
| `pnpm lint` | Runs ESLint |
| `pnpm tokens` | Regenerates the design tokens from `c2b.config.json` |
| `pnpm release <version>` | Prepares a release commit and tag (see below) |

## Where things live

| Path | Contents |
| --- | --- |
| `c2b.config.json` | The design tokens: colours, typography, fonts, spacing, radius, shadows, breakpoints, and the base element styles |
| `src/components/` | The components, one folder each, with stories beside them. Conventions in [`docs/components/`](./docs/components/README.md) |
| `src/index.ts` | The package's root entry |
| `src/styles/` | Global styles (`main.scss`, `base/`) and, in `c2b/`, the files component2block generates |
| `src/utils/` | Shared prop option sets (`propClasses.tsx`) |
| `src/stories/` | Overview pages: About, the changelog and the Stylebook, which reads token names and values straight from `c2b.config.json` |
| `public/fonts/` | The self-hosted fonts and their licenses, served by Storybook and copied into the package |
| `scripts/` | The package build and test scripts |

## Design tokens

Edit `c2b.config.json`, then run `pnpm tokens` (Storybook's scripts and `pnpm build` do it too). Never edit the files in `src/styles/c2b/` or `public/fonts.css` by hand. Commit them: CI fails when they're out of date.

## Releasing

Add each change under `## [Unreleased]` in `CHANGELOG.mdx` as you go. To release, on a clean, up-to-date `main`:

```bash
pnpm release 0.2.0
```

This moves the unreleased entries into a dated `0.2.0` section, bumps `package.json`, refreshes the lockfile, runs lint, typecheck, build and tests, then commits `release: 0.2.0` and tags `0.2.0`. Nothing is pushed. Review it, then:

```bash
git push && git push --tags
```

Pushing the tag runs `.github/workflows/publish.yml`. It checks the tag matches `package.json` and is on `main`, builds and tests, then publishes to npm through [trusted publishing](https://docs.npmjs.com/trusted-publishers), with provenance and no token. A prerelease version such as `0.2.0-beta.1` publishes under the `next` tag.

The first release has to be published by hand, because npm only lets you set up trusted publishing on a package that already exists: run `pnpm release 0.1.0`, then `npm publish`, then push. The workflow sees the version is already on npm and skips it. Then add the trusted publisher on npmjs.com (package settings → Trusted publishing → GitHub Actions, repository `troychaplin/community-ui`, workflow `publish.yml`).

## Storybook

Storybook deploys to GitHub Pages on every push to `main`, through `.github/workflows/deploy-storybook.yml`. Pull requests run lint, typecheck, the package build and tests, and a Storybook build through `.github/workflows/ci.yml`.
