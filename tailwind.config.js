/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pine: {
          50: '#f0f7f3',
          100: '#dceee3',
          200: '#bdddc9',
          300: '#94c4a8',
          400: '#67a584',
          500: '#468966',
          600: '#346e50',
          700: '#2a5740',
          800: '#234634',
          900: '#1e3a2c',
          950: '#0e1f17',
        },
        sage: {
          50: '#f6f7f5',
          100: '#e9ebe6',
          200: '#d5d9cf',
          300: '#b8bfaf',
          400: '#99a38d',
          500: '#7f8a71',
          600: '#646f57',
          700: '#4f5744',
          800: '#414739',
          900: '#383d32',
        },
        bark: {
          50: '#faf7f3',
          100: '#f3ece2',
          200: '#e6d8c4',
          300: '#d5be9f',
          400: '#c4a27a',
          500: '#b48a5c',
          600: '#9b714c',
          700: '#7d583f',
          800: '#674737',
          900: '#553c30',
        },
      },
      fontFamily: {
        display: ['"Julius Sans One"', 'sans-serif'],
        sans: ['"Open Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
