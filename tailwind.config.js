/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f4f7fb',
          100: '#e8eef7',
          200: '#cfdcf0',
          300: '#a8c0e2',
          400: '#7b9ed0',
          500: '#557eb8',
          600: '#3d63a0',
          700: '#315184',
          800: '#2a456d',
          900: '#0b2545',
          950: '#071a33'
        },
        gold: {
          300: '#f3d27a',
          400: '#e8bc55',
          500: '#d9a441',
          600: '#b9842f'
        }
      },
      boxShadow: {
        card: '0 10px 30px rgba(11, 37, 69, 0.08)',
        soft: '0 4px 16px rgba(11, 37, 69, 0.06)'
      }
    }
  },
  plugins: []
};
