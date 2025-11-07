/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'pastel-pink': '#FFB6C1',
        'pastel-blue': '#B4C7E7',
        'pastel-purple': '#D4C5F9',
        'pastel-yellow': '#FFFACD',
        'pastel-green': '#C1FFC1',
        'dark-bg': '#1a1a2e',
        'accent': '#7B68EE',
      },
    },
  },
  plugins: [],
}

