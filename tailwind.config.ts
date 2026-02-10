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
        fintech: {
          50: '#f0fafa',
          100: '#d6ecec',
          200: '#9FC9CC',
          300: '#6db5b5',
          400: '#4CC9C0',
          500: '#2F8F8B',
          600: '#1F6F73',
          700: '#165A5C',
          800: '#0E4244',
          900: '#082d2f',
        },
        surface: {
          50: '#ffffff',
          100: '#f8fafa',
          200: '#f0f5f5',
          300: '#e5ebeb',
          800: '#1a1a2e',
          900: '#0f0f1a',
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'fintech-gradient': 'linear-gradient(135deg, #2F8F8B 0%, #1F6F73 100%)',
      },
      boxShadow: {
        'glow': '0 0 30px rgba(47, 143, 139, 0.3)',
        'glow-sm': '0 0 20px rgba(47, 143, 139, 0.2)',
        'glow-lg': '0 0 60px rgba(47, 143, 139, 0.4)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'ticker': 'ticker 30s linear infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(47,143,139,0.2)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 40px rgba(47,143,139,0.4)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
