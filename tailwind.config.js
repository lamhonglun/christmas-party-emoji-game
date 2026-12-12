/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pine: {
          950: '#0B241C',
          900: '#123328',
          800: '#164A3A',
          700: '#1B5C47',
          600: '#247056',
        },
        gold: {
          200: '#F5E6A8',
          300: '#EBD37A',
          400: '#E0C35A',
          500: '#D4AF37',
          600: '#C49A2A',
        },
        cream: {
          50: '#FFFDF8',
          100: '#FBF6EA',
          200: '#F3E6C8',
          300: '#E8D5A8',
        },
        holly: {
          500: '#B43344',
          600: '#9B2335',
          700: '#7A1B2A',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans TC"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(212, 175, 55, 0.18)',
      },
    },
  },
  plugins: [],
};
