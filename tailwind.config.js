/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        theme: {
          bg: 'var(--theme-bg)',
          secondary: 'var(--theme-bg-secondary)',
          text: 'var(--theme-text)',
          muted: 'var(--theme-muted)',
          primary: 'var(--theme-primary)',
          'primary-light': 'var(--theme-primary-light)',
          card: 'var(--theme-card)',
          'card-blue': 'var(--theme-card-blue)',
        },
        brand: {
          50:  '#f0f4ff',
          100: '#dde6ff',
          200: '#c0cdff',
          300: '#97aafd',
          400: '#6d7ff9',
          500: '#4a56f3',
          600: '#3a3fe8',
          700: '#302fd1',
          800: '#282aa9',
          900: '#252985',
          950: '#161750',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
