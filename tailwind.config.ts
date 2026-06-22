import type { Config } from 'tailwindcss'

export default {
  content: [
    './src/**/*.{ts,tsx}',
    './.storybook/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Nashville Plywood brand palette — sourced from nashvilleplywood.com child theme CSS
        navy: {
          50:  '#EEF3FC',
          100: '#D0E1F8',
          200: '#A0C3F1',
          300: '#609DCE',
          400: '#2F72B0',
          500: '#0F4E90',
          600: '#003773', // brand primary
          700: '#002860',
          800: '#001840',
          900: '#000D20',
        },
        // Warm amber — complementary accent for a lumber/wood company
        amber: {
          50:  '#FEF9EE',
          100: '#FDF0CC',
          200: '#FAE099',
          300: '#F5C84A',
          400: '#F0AA0F',
          500: '#D48B00',
          600: '#B06C00',
          700: '#834F00',
          800: '#563300',
          900: '#2B1900',
        },
        stone: {
          50:  '#F5F6F8',
          100: '#E8EBF0',
          200: '#D1D6E0',
          300: '#B0B9C8',
          400: '#8A95A8',
          500: '#67738A',
          600: '#4D5770',
          700: '#363E52',
          800: '#222736',
          900: '#11131B',
        },
        // Semantic surface tokens
        surface: {
          DEFAULT: '#FFFFFF',
          muted:   '#F5F6F8',
          subtle:  '#E8EBF0',
          border:  '#D1D6E0',
        },
        // Semantic primary — maps to navy.600
        primary: {
          DEFAULT: '#003773',
          dark:    '#002860',
          light:   '#A0C3F1',
          fg:      '#EEF3FC',
        },
      },
      fontFamily: {
        sans:    ['"Saira Condensed"', 'sans-serif'],
        body:    ['Karla', 'sans-serif'],
        mono:    ['SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config
