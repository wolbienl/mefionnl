/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#f14729',
          dark: '#d13a20',
          light: '#ff5a3d',
        },
        accent: {
          blue: '#0066cc',
          green: '#00a86b',
        },
        teal: {
          DEFAULT: '#1a5f7a',
          dark: '#0d3d52',
          light: '#2d7a9e',
        },
        navy: {
          DEFAULT: '#1e3a5f',
          dark: '#0f1e3a',
          light: '#2d5080',
        },
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

