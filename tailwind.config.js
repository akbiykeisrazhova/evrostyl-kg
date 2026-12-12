/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: { DEFAULT: '#d4af37', light: '#ecd27a', dark: '#a8841f' },
        ink: {
          900: '#0b0b0c',
          800: '#151517',
          700: '#202024',
          600: '#2c2c31',
          500: '#5b5b63',
          400: '#8a8a93',
          300: '#c5c5cb',
        },
        cream: '#f7f5ef',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
        display: ['Montserrat', 'Inter', 'system-ui', 'Arial', 'sans-serif'],
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(22px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        pop: {
          '0%': { opacity: '0', transform: 'scale(.96) translateY(10px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        ping2: {
          '0%': { transform: 'scale(1)', opacity: '.55' },
          '100%': { transform: 'scale(1.7)', opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fadeUp .7s ease both',
        'fade-in': 'fadeIn .4s ease both',
        pop: 'pop .25s ease both',
        ping2: 'ping2 1.8s cubic-bezier(0,0,.2,1) infinite',
      },
    },
  },
  plugins: [],
}
