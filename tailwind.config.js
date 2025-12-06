/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,ts,js,jsx,tsx}"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'rocket': {
          'purple': {
            500: '#8257e6',
            600: '#6b46c1',
          },
          'green': {
            '500': '#04d361',
          },
          'gray': {
            50: '#f8f8f8',
            100: '#e1e1e6',
            200: '#a8a8b3',
            300: '#737380',
            800: '#29292e',
            850: '#1f2729',
            900: '#121214',
          }
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}

