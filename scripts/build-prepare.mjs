import { cpSync, rmSync } from 'node:fs';
import { generate } from '@troychaplin/component2block';

process.chdir(import.meta.dirname + '/..');

// Both Vite passes consume generated sources and share the generator's output directory.
rmSync('dist', { recursive: true, force: true });
generate();

// c2b already copies the font files with package-relative URLs (public/fonts.css uses site-root
// URLs). The fonts are under the SIL Open Font License, which has to travel with them.
cpSync('public/fonts', 'dist/fonts', { recursive: true });
