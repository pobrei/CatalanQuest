/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: {
          light: '#F8FAFC',
          dark: '#0B0F19',
          inset: '#080C14',
        },
        surface: {
          DEFAULT: '#111827',
          raised: '#1E293B',
          inset: '#0F172A',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        // Mediterranean Brand Palette
        cerulean: {
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7', // Signature Primary
          700: '#0369A1',
          800: '#075985',
          900: '#0C4A6E',
          950: '#082F49',
        },
        catalanGold: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B', // Signature Gold
          600: '#D97706',
          700: '#B45309',
          800: '#92400E',
          900: '#78350F',
          950: '#451A03',
        },
        terracotta: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C', // Signature Warmth
          700: '#C2410C',
          800: '#9A3412',
          900: '#7C2D12',
          950: '#431407',
        },
        jade: {
          50: '#ECFDF5',
          400: '#34D399',
          500: '#10B981', // Signature Success
          600: '#059669',
          950: '#022C22',
        },
        roseFeedback: {
          50: '#FFF1F2',
          400: '#FB7185',
          500: '#F43F5E', // Signature Error
          600: '#E11D48',
          950: '#4C0519',
        },
        slate: {
          750: '#283548',
          850: '#172033',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'tactile-cerulean': '0 4px 0 #0369A1',
        'tactile-cerulean-active': '0 1px 0 #0369A1',
        'tactile-gold': '0 4px 0 #B45309',
        'tactile-gold-active': '0 1px 0 #B45309',
        'tactile-terracotta': '0 4px 0 #9A3412',
        'tactile-terracotta-active': '0 1px 0 #9A3412',
        'tactile-emerald': '0 4px 0 #047857',
        'tactile-emerald-active': '0 1px 0 #047857',
        'tactile-rose': '0 4px 0 #BE123C',
        'tactile-rose-active': '0 1px 0 #BE123C',
        'tactile-slate': '0 4px 0 #1E293B',
        'tactile-slate-active': '0 1px 0 #1E293B',
        'ambient-glow': '0 0 30px rgba(2, 132, 199, 0.15)',
        'ambient-card': '0 8px 30px rgba(0, 0, 0, 0.3)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.03)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
}
