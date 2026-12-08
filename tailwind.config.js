/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        orivon: {
          paper: '#070e0d',
          ink: '#f3f5f2',
          accent: '#26f7bc',
          green: '#26f7bc',
        },
      },
    },
  },
  plugins: [],
};
