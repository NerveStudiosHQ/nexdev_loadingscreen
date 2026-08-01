/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
    theme: {
        extend: {
            colors: {
                // Legacy palette kept around so any stray `nexdev-*` class still
                // resolves to a sensible color. Theme-aware UI should use the
                // CSS variables (`var(--brand-primary)` / `.brand-text` /
                // `.brand-gradient`) instead — those re-skin from Config.Theme.
                nexdev: {
                    50:  '#fafafa',
                    100: '#f4f4f5',
                    200: '#e4e4e7',
                    300: '#d4d4d8',
                    400: '#a1a1aa',
                    500: '#71717a',
                    600: '#52525b',
                    700: '#3f3f46',
                    800: '#27272a',
                    900: '#18181b',
                },
            },
            fontFamily: {
                display: ['Exo', 'system-ui', 'sans-serif'],
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%':      { transform: 'translateY(-14px)' },
                },
                'spin-slow': {
                    '0%':   { transform: 'rotate(0deg)' },
                    '100%': { transform: 'rotate(360deg)' },
                },
                shimmer: {
                    '0%':   { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                // Glow pulses by varying spread distance only — the color is
                // driven by `--brand-glow` so changing Config.Theme.glow
                // restyles this animation live.
                glow: {
                    '0%, 100%': { boxShadow: '0 0 22px 0px var(--brand-glow)' },
                    '50%':      { boxShadow: '0 0 56px 4px var(--brand-glow)' },
                },
            },
            animation: {
                float:       'float 4s ease-in-out infinite',
                shimmer:     'shimmer 2.4s linear infinite',
                glow:        'glow 3.6s ease-in-out infinite',
                'spin-slow': 'spin-slow 2.8s linear infinite',
            },
        },
    },
    plugins: [],
};
