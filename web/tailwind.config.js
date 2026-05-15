/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
    theme: {
        extend: {
            colors: {
                nex: {
                    50:  '#faf5ff',
                    100: '#f3e8ff',
                    200: '#e9d5ff',
                    300: '#d8b4fe',
                    400: '#c084fc',
                    500: '#a855f7',
                    600: '#9333ea',
                    700: '#7e22ce',
                    800: '#6b21a8',
                    900: '#581c87',
                },
            },
            fontFamily: {
                display: ['Inter', 'system-ui', 'sans-serif'],
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%':      { transform: 'translateY(-14px)' },
                },
                shimmer: {
                    '0%':   { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                glow: {
                    '0%, 100%': { boxShadow: '0 0 24px rgba(168, 85, 247, 0.45)' },
                    '50%':      { boxShadow: '0 0 48px rgba(168, 85, 247, 0.85)' },
                },
            },
            animation: {
                float:   'float 4s ease-in-out infinite',
                shimmer: 'shimmer 2.4s linear infinite',
                glow:    'glow 3s ease-in-out infinite',
            },
        },
    },
    plugins: [],
};
