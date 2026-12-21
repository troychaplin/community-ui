import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { isClientModule, useClientDirective } from './scripts/vite-use-client';

// Storybook builds on this config too. It ignores build.lib, which is for `pnpm build`.

// Client components go in a chunk of their own, so the 'use client' banner only reaches the code
// that needs it. Every other source module goes in a shared chunk that both the entry and the client
// chunk import, which keeps server-safe code out of the client chunk without an import cycle.
const codeSplitting = {
    groups: [
        {
            name: 'client',
            test: isClientModule,
            priority: 2,
            includeDependenciesRecursively: false,
        },
        {
            name: 'shared',
            test: (id: string) => id.includes('/src/') && !id.endsWith('/src/index.ts'),
            priority: 1,
            includeDependenciesRecursively: false,
        },
    ],
};

// The component build owns the link context. Use its public entry for the provider and hooks so
// root and subpath consumers always read the same React context.
const sharedLinkProvider: Plugin = {
    name: 'community-ui:shared-link-provider',
    enforce: 'pre',
    apply: (config, env) => env.command === 'build' && !!config.build?.lib,
    resolveId(source) {
        if (/^(?:\.\/components|\.\.)\/LinkProvider(?:\/(?:index|Link|useLinkContext))?$/.test(source)) {
            return { id: '@troychaplin/community-ui/LinkProvider', external: true };
        }
    },
};

export default defineConfig({
    plugins: [react(), useClientDirective(), sharedLinkProvider],
    // Resolves the `@/*` alias from tsconfig.json
    resolve: { tsconfigPaths: true },
    build: {
        // build-prepare cleans dist and stages the generated styles and fonts.
        emptyOutDir: false,
        copyPublicDir: false,
        lib: {
            entry: 'src/index.ts',
            formats: ['es', 'cjs'],
            cssFileName: 'style',
        },
        rollupOptions: {
            external: ['react', 'react-dom', 'react/jsx-runtime', 'lucide-react'],
            // Required by includeDependenciesRecursively: false. The entry keeps every export it
            // declares, and Rolldown may add internal ones.
            preserveEntrySignatures: 'allow-extension',
            output: [
                {
                    format: 'es',
                    entryFileNames: 'index.mjs',
                    chunkFileNames: '_shared/[name]-[hash].mjs',
                    codeSplitting,
                },
                {
                    format: 'cjs',
                    entryFileNames: 'index.cjs',
                    chunkFileNames: '_shared/[name]-[hash].cjs',
                    codeSplitting,
                },
            ],
        },
    },
});
