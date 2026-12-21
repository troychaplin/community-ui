import type { StorybookConfig } from '@storybook/react-vite';
import remarkGfm from 'remark-gfm';

const config: StorybookConfig = {
    stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
    addons: [
        // preview.ts owns layer order through main.scss. Let the preset handle fonts only.
        { name: '@troychaplin/component2block/preset', options: { layers: [] } },
        {
            name: '@storybook/addon-docs',
            options: {
                mdxPluginOptions: {
                    mdxCompileOptions: {
                        remarkPlugins: [remarkGfm],
                    },
                },
            },
        },
        '@storybook/addon-a11y',
        '@storybook/addon-mcp',
    ],
    // public/fonts also ships in the npm package, through component2block's font copy
    staticDirs: ['../public'],
    // Storybook 11 sorts the sidebar from here; it no longer reads `parameters.options.storySort`
    // in preview.ts. The first entry is the page Storybook opens on, so Overview/About leads.
    // Everything under Components, groups included, sorts alphabetically.
    storySorts: [
        {
            method: 'alphabetical',
            order: [
                'Overview',
                ['About', 'Changelog', 'Stylebook', ['Colors', 'Typography', 'Spacing', 'Effects', 'Content Flow'], 'Templates'],
                'Components',
                '*',
            ],
        },
    ],
    framework: '@storybook/react-vite',
    typescript: {
        reactDocgen: 'react-docgen-typescript',
    },
    viteFinal: async (config) => {
        // staticDirs already copies public/. Vite's own publicDir copy writes the same files at the
        // same time, and the race can fail the build with EEXIST.
        config.publicDir = false;

        // GitHub Pages serves the build from /<repo>/; the deploy workflow sets this
        if (process.env.STORYBOOK_BASE_PATH) {
            config.base = process.env.STORYBOOK_BASE_PATH;
        }

        return config;
    },
};

export default config;
