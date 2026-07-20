import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import obfuscator from 'rollup-plugin-obfuscator';

// Vite root is this `web/` folder. `bun run build` writes the compiled,
// obfuscated bundle to web/build/ — the folder FiveM serves (fxmanifest's
// loadscreen points at web/build/index.html).
//
// Static runtime files (audio/, images/, logo.png, the config.js dev
// snapshot) live in web/public/ and are copied into build/ on every build;
// `bun run dev` serves them at /assets/* and /config.js automatically.
export default defineConfig(() => ({
    plugins: [
        react(),
        obfuscator({
            global: true,
            apply: 'build',
            options: {
                // IMPORTANT: keep this profile conservative.
                //
                // `transformObjectKeys` and `splitStrings` both rewrite the
                // way property names are read at runtime, which silently
                // breaks the JSON payloads that client.lua spreads onto
                // React state (Config.UI toggles, Config.Stats fields,
                // Config.Features, etc.). When those transforms are on, the
                // bundle even crashes on initial mount inside CEF/JSDOM with
                // "t[...] is not a function" from React's reconciler.
                //
                // We keep identifier renaming + a base64 string array so the
                // bundle still looks obfuscated, but never touch property
                // keys or split string literals.
                compact: true,
                controlFlowFlattening: false,
                deadCodeInjection: false,
                identifierNamesGenerator: 'hexadecimal',
                renameGlobals: false,
                selfDefending: false,
                stringArray: true,
                stringArrayEncoding: ['base64'],
                stringArrayThreshold: 0.6,
                splitStrings: false,
                transformObjectKeys: false,
                numbersToExpressions: false,
                simplify: true,
                target: 'browser',
            },
        }),
    ],
    base: './',
    server: {
        port: 5173,
        open: true,
    },
    build: {
        outDir: 'build',
        emptyOutDir: true,
        assetsDir: 'assets/build',
        cssCodeSplit: false,
        minify: 'terser',
        terserOptions: {
            compress: { passes: 3, drop_console: true, drop_debugger: true },
            mangle: { toplevel: true },
            format: { comments: false },
        },
        rollupOptions: {
            output: {
                entryFileNames: 'main.js',
                chunkFileNames: 'assets/build/[hash].js',
                assetFileNames: (info) => {
                    if (info.name && info.name.endsWith('.css')) return 'main.css';
                    return 'assets/build/[hash][extname]';
                },
            },
        },
    },
}));
