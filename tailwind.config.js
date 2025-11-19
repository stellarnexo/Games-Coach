/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'chatgpt': {
          bg: '#0d0d0d',
          'bg-light': '#171717',
          'bg-hover': '#202020',
          border: '#303030',
          text: '#ececec',
          'text-secondary': '#b4b4b4',
          'text-muted': '#8e8e8e',
          accent: '#ff6b9d',
          'accent-hover': '#ff5a8c',
          'accent-secondary': '#c084fc',
        },
      },
    },
  },
  plugins: [],
};
