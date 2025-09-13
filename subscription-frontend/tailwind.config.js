/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: 'hsl(222.2 84% 4.9%)',
          light: 'hsl(0 0% 100%)',
        },
        foreground: {
          DEFAULT: 'hsl(210 40% 96%)',
          dark: 'hsl(222.2 84% 4.9%)',
        },
        primary: {
          DEFAULT: '#6366f1',
          dark: '#818cf8',
        },
      },
      boxShadow: {
        card: '0 2px 8px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
}

