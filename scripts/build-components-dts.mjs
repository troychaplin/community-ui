import { execFileSync } from 'node:child_process';
import { readdirSync, existsSync, rmSync, mkdirSync, copyFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rollup } from 'rollup';
import dts from 'rollup-plugin-dts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const srcDir = resolve(root, 'src/components');
const distDir = resolve(root, 'dist');
const tempDir = resolve(root, 'dist/.dts-temp');

// Step 1: emit all declarations to a temp directory.
// rootDir defaults to the project root, so each source file lands at
// dist/.dts-temp/src/components/<Name>/index.d.ts — the same relative
// structure as the source tree.
execFileSync(
    process.execPath,
    [
        resolve(root, 'node_modules/typescript/bin/tsc'),
        '--project',
        'tsconfig.build.json',
        '--declaration',
        '--emitDeclarationOnly',
        '--noEmit',
        'false',
        '--outDir',
        tempDir,
    ],
    { cwd: root, stdio: 'inherit' },
);

// The generated tokens source lives in src/styles/c2b as JS plus a sibling
// .d.ts file. tsc does not copy that declaration into outDir, so stage it
// manually for rollup-plugin-dts to resolve the components that import it.
const tokensDeclSource = resolve(root, 'src/styles/c2b/wpc-tokens.d.ts');
const tokensDeclDest = resolve(tempDir, 'src/styles/c2b/wpc-tokens.d.ts');
if (existsSync(tokensDeclSource)) {
    mkdirSync(dirname(tokensDeclDest), { recursive: true });
    copyFileSync(tokensDeclSource, tokensDeclDest);
}

// Step 2: bundle each public entry's declaration chain into a single index.d.ts.
// rollup-plugin-dts follows all import/re-export references and inlines
// transitive types, so the output is fully self-contained.
const componentDirs = readdirSync(srcDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .filter((name) => {
        return (
            existsSync(resolve(srcDir, name, 'index.ts')) ||
            existsSync(resolve(srcDir, name, 'index.tsx'))
        );
    });

for (const entry of ['', ...componentDirs.map((name) => 'components/' + name)]) {
    const input = resolve(tempDir, 'src', entry, 'index.d.ts');
    const bundle = await rollup({
        input,
        plugins: [dts()],
        external: ['react', 'react/jsx-runtime', 'react-dom', 'lucide-react', /\.(css|scss|json)$/],
    });

    // Both formats expose the same named exports. NodeNext needs distinct module identities.
    const file = resolve(distDir, entry, 'index.d.ts');
    await bundle.write({ file, format: 'es' });
    await bundle.close();
    copyFileSync(file, resolve(distDir, entry, 'index.d.cts'));
}

// Step 3: clean up the intermediate declarations.
rmSync(tempDir, { recursive: true, force: true });
