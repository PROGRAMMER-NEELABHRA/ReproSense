/** @type {import('tailwindcss').Config} */
export default {
    darkMode: "class",
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                accent: {
                    50: '#f0fdf4',
                    100: '#dcfce7',
                    200: '#bbf7d0',
                    300: '#86efac',
                    400: '#4ade80',
                    500: '#3ddc6e',
                    600: '#2a9e4e',
                    700: '#1f7a3a',
                    800: '#165e2b',
                    900: '#0f4620',
                    DEFAULT: '#3ddc6e',
                    dim: '#2a9e4e',
                    glow: 'rgba(61,220,110,0.15)',
                },
                tactical: {
                    base: '#080c0a',
                    panel: '#0d1210',
                    card: '#111915',
                    input: '#0a100c',
                    hover: '#162019',
                    'table-alt': '#0f1712',
                },
                border: {
                    DEFAULT: '#1e2e22',
                    bright: '#2a4030',
                    accent: '#3a6b44',
                },
                text: {
                    primary: '#c8e8d0',
                    secondary: '#7a9e84',
                    dim: '#3d5e45',
                    mono: '#5ddb8a',
                },
                danger: {
                    50: '#fef2f2',
                    100: '#fee2e2',
                    500: '#e05252',
                    700: '#8b2424',
                    DEFAULT: '#e05252',
                    dim: '#8b2424',
                },
                warn: {
                    500: '#d4a017',
                    700: '#7a5a08',
                    DEFAULT: '#d4a017',
                    dim: '#7a5a08',
                },
            },
            fontFamily: {
                mono: ["'Courier New'", 'monospace'],
                body: ["'Courier New'", 'monospace'],
                cond: ["'Courier New'", 'monospace'],
            },
            fontSize: {
                'xs': '11px',
                'sm': '12px',
                'base': '13px',
                'lg': '15px',
                'xl': '18px',
            },
            animation: {
                'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
                'scan-move': 'scanMove 8s linear infinite',
            },
            keyframes: {
                'pulse-dot': {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.5' },
                },
                'scanMove': {
                    '0%': { backgroundPosition: '0 0' },
                    '100%': { backgroundPosition: '0 200px' },
                },
            },
            boxShadow: {
                'glow': '0 0 20px rgba(61, 220, 110, 0.15)',
                'glow-sm': '0 0 12px rgba(61, 220, 110, 0.1)',
            },
            spacing: {
                'topbar': '56px',
                'nav': '44px',
            },
        },
    },
    plugins: [],
}
