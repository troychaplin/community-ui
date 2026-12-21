// Checks the built package through its own exports map, the way a consumer loads it. Run after
// `pnpm build`.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const name = '@troychaplin/community-ui';
const require = createRequire(import.meta.url);
const link = (props) => createElement('a', { ...props, 'data-router': 'custom' });
const components = readdirSync('dist/components', { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_'))
    .map((entry) => entry.name);

for (const load of [(id) => import(id), require]) {
    const root = await load(name);
    const links = await load(name + '/LinkProvider');
    const buttons = await load(name + '/Button');

    // Root and subpath imports share one LinkProvider, so they read the same React context
    assert.equal(root.LinkProvider, links.LinkProvider);

    for (const [provider, button] of [
        [root.LinkProvider, buttons.Button],
        [links.LinkProvider, root.Button],
    ]) {
        const html = renderToStaticMarkup(
            createElement(provider, { component: link }, createElement(button, { href: '/docs' }, 'Docs')),
        );
        assert.match(html, /data-router="custom"/);
    }

    for (const component of components) {
        assert.ok(await load(`${name}/${component}`), component);
    }
}

// Every stylesheet in the exports map resolves to a file, and the fonts it points at ship too
for (const path of ['styles.css', 'tokens.css', 'base-styles.css', 'layout.css', 'typography.css', 'fonts.css']) {
    assert.ok(existsSync(require.resolve(`${name}/${path}`)), path);
}
for (const component of components.filter((component) => existsSync(`src/components/${component}/styles.scss`))) {
    require.resolve(`${name}/${component}.css`);
    require.resolve(`${name}/${component}.scss`);
}
for (const path of ['dist/fonts.css', 'dist/style.css']) {
    const urls = [...readFileSync(path, 'utf8').matchAll(/url\('(\.\/fonts\/[^']+)'\)/g)].map((match) => match[1]);
    assert.equal(urls.length, 3, path);
    for (const url of urls) assert.ok(existsSync(join(dirname(path), url)), url);
}

// Next.js needs 'use client' at the top of every file that uses React hooks or context
const hooks = /import\s*\{[^}]*\b(?:use[A-Z]\w*|createContext)\b[^}]*\}\s*from\s*"react"/;
const files = readdirSync('dist', { recursive: true }).filter((file) => file.endsWith('.mjs'));
for (const file of files) {
    const code = readFileSync(join('dist', file), 'utf8');
    if (hooks.test(code)) assert.match(code, /^"use client";/, file);
}

// Exercise the public types through package self-references, including every component
const fixture = mkdtempSync(join(import.meta.dirname, 'consumer-'));
try {
    const source = `
        import { Button, type ButtonProps, LinkProvider, type IconName } from '${name}';
        import { Button as SubButton } from '${name}/Button';
        import { LinkProvider as SubProvider } from '${name}/LinkProvider';
        import { wpcTokens } from '${name}/tokens';
        ${components.map((component) => `import '${name}/${component}';`).join('\n')}
        const props: ButtonProps = { children: 'Docs', href: '/docs' };
        const button: typeof SubButton = Button;
        const provider: typeof LinkProvider = SubProvider;
        const icon: IconName = 'map-pin';
        const tokens: Record<string, Record<string, string>> = wpcTokens;
        // @ts-expect-error children is required
        const invalid: ButtonProps = {};
        // @ts-expect-error the subpath must also enforce required props
        const invalidSub: import('${name}/Button').ButtonProps = {};
        // @ts-expect-error only the icons in the set are valid
        const invalidIcon: IconName = 'not-an-icon';
    `;
    for (const ext of ['mts', 'cts']) writeFileSync(join(fixture, 'consumer.' + ext), source);
    for (const module of ['NodeNext', 'Preserve']) {
        writeFileSync(
            join(fixture, 'tsconfig.json'),
            JSON.stringify({
                compilerOptions: {
                    module,
                    moduleResolution: module === 'Preserve' ? 'Bundler' : 'NodeNext',
                    strict: true,
                    noEmit: true,
                    noUnusedLocals: false,
                    noUncheckedSideEffectImports: true,
                    skipLibCheck: false,
                    types: ['react'],
                },
            }),
        );
        execFileSync(process.execPath, [require.resolve('typescript/bin/tsc'), '-p', fixture], {
            stdio: 'inherit',
        });
    }
} finally {
    rmSync(fixture, { recursive: true, force: true });
}

console.log(`  ✓ ${name}: ESM, CommonJS, ${components.length} subpaths, stylesheets, fonts and types`);
