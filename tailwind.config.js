/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
      },
    },
    extend: {
      colors: {
        midnight: '#202729',
        slate: '#354B4A',
        copper: '#B47752',
        sand: '#E5D5C3',
        ivory: '#F5F1EA',
        dark: '#171D1E',
        light: '#FAF8F4',
        muted: '#89918D',
        border: '#D8D0C6',
      },
      fontFamily: {
        display: ['var(--font-display)', 'var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 24s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
      boxShadow: {
        'soft': '0 4px 24px rgba(23, 29, 30, 0.08)',
        'bold': '0 16px 40px rgba(23, 29, 30, 0.16)',
        'copper': '0 10px 30px rgba(180, 119, 82, 0.25)',
        'dark-card': '0 20px 50px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
}
