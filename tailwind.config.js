/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream:  '#f5f0e0',
        mauve:  '#c4b0c8',
        'mauve-dark': '#9a8aa0',
        wine:   '#8b1a3a',
        peach:  '#f2dfc8',
        ink:    '#1a1018',
        hotpink:'#ff0090',
        'off-white': '#fafaf8',
        'sky-blue': '#7aaccc',
      },
      fontFamily: {
        bebas:  ['"Bebas Neue"', 'sans-serif'],
        serif:  ['"DM Serif Display"', 'serif'],
        mono:   ['"Space Mono"', 'monospace'],
        kr:     ['"Noto Sans KR"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
