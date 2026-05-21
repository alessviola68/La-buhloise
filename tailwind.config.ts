import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef3ff',
          100: '#dce6ff',
          200: '#b2cdff',
          300: '#6da4ff',
          400: '#3b82f6',
          500: '#0c3b7a',
          600: '#0a3168',
          700: '#082756',
          800: '#061d44',
          900: '#041332',
          950: '#020a1f',
        },
        accent: {
          gold: '#d4a843',
          'gold-light': '#e8c96a',
          'gold-dark': '#b08930',
          red: '#dc2626',
          'red-light': '#ef4444',
        },
        surface: {
          dark: '#0f172a',
          card: '#1e293b',
          'card-hover': '#263548',
          border: '#334155',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #041332 0%, #0c3b7a 50%, #082756 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
