import { builtinModules } from 'node:module';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import pkg from './package.json';
import { nestUtilitiesLayerPlugin } from './scripts/css/nestUtilitiesLayer.mjs';

const externalPackages = new Set([
    ...Object.keys(pkg.dependencies ?? {}),
    ...Object.keys(pkg.peerDependencies ?? {}),
]);

const external = (id: string) => {
    if (id.startsWith('node:')) return true;
    if (builtinModules.includes(id)) return true;
    if (id.startsWith('prismjs/')) return true;
    if (id.startsWith('firebase/')) return true;

    return [...externalPackages].some((packageName) => (
        id === packageName || id.startsWith(`${packageName}/`)
    ));
};

export default defineConfig({
    // CR-166: the utilities of the framework in `utilities.llmnative`, so the app's always win over them.
    plugins: [nestUtilitiesLayerPlugin()],
    build: {
        target: 'baseline-widely-available',
        lib: {
            entry: {
                index: resolve(__dirname, 'src/index.ts'),
                vite: resolve(__dirname, 'src/providers/proxy/vite.ts'),
                server: resolve(__dirname, 'src/providers/ai/server.ts'),
            },
            formats: ['es', 'cjs'],
            cssFileName: 'index',
            fileName: (format, entryName) =>
                format === 'es' ? `${entryName}.mjs` : `${entryName}.js`,
        },
        rolldownOptions: {
            external,
        },
        sourcemap: true,
        emptyOutDir: true,
    },
});
