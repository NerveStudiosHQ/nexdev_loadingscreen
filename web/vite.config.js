import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import obfuscator from 'rollup-plugin-obfuscator';

// Vite root is this `web/` folder. Build output is written to ../html so
// FiveM (which is pointed at html/index.html via fxmanifest) loads the
// compiled, obfuscated bundle. Only ../html ships — the web/ folder stays
// on your dev machine.
//
// During `npm run dev`, publicDir is pointed at ../html so the dev server
// serves the audio/, images/ and logo.png from html/assets/* at /assets/*.
// During `npm run build` we set publicDir: false to prevent Vite from
// trying to copy html/ into itself.
export default defineConfig(({ command }) => ({
    plugins: [
        react(),
        obfuscator({
            global: true,
            apply: 'build',
            options: {
                compact: true,
                controlFlowFlattening: true,
                controlFlowFlatteningThreshold: 0.6,
                deadCodeInjection: true,
                deadCodeInjectionThreshold: 0.2,
                identifierNamesGenerator: 'hexadecimal',
                renameGlobals: false,
                selfDefending: false,
                stringArray: true,
                stringArrayEncoding: ['base64'],
                stringArrayThreshold: 0.75,
                splitStrings: true,
                splitStringsChunkLength: 8,
                transformObjectKeys: true,
                numbersToExpressions: true,
                simplify: true,
                target: 'browser',
            },
        }),
    ],
    base: './',
    publicDir: command === 'serve' ? '../html' : false,
    server: {
        port: 5173,
        open: true,
        fs: {
            // Permit Vite to read files outside the `web/` root so the dev
            // server can serve ../html/assets/* to the browser.
            allow: ['..'],
        },
    },
    build: {
        outDir: '../html',
        emptyOutDir: false, // preserve html/assets/{audio,images}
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
