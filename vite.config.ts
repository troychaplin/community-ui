import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Storybook builds on this config
export default defineConfig({
    plugins: [react()],
    // Resolves the `@/*` alias from tsconfig.json
    resolve: { tsconfigPaths: true },
});
