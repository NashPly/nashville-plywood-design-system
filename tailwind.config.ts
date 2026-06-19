import type { Config } from 'tailwindcss'

export default {
  content: [
    './src/**/*.{ts,tsx}',
    './.storybook/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Nashville Plywood brand palette — warm wood tones
        // Update hex values to match official brand guidelines
        wood: {
          50:  '#FAF5EF',
          100: '#F0E3D0',
          200: '#DEC6A0',
          300: '#C9A070',
          400: '#B07C48',
          500: '#8B5A2B',
          600: '#6B4220',
          700: '#4E2E14',
          800: '#341D0C',
          900: '#1A0E05',
        },
        forest: {
          50:  '#EEF5EE',
          100: '#D4E8D4',
          200: '#A8D1AA',
          300: '#6EB970',
          400: '#3D9940',
          500: '#2C7A2E',
          600: '#1F5B21',
          700: '#164018',
          800: '#0D270F',
          900: '#061306',
        },
        stone: {
          50:  '#FAF9F7',
          100: '#F0EDE8',
          200: '#DDD9D2',
          300: '#C4BFB5',
          400: '#A59F94',
          500: '#857F72',
          600: '#625C50',
          700: '#413C33',
          800: '#252119',
          900: '#100E0A',
        },
        // Semantic surface tokens
        surface: {
          DEFAULT: '#FFFFFF',
          muted:   '#FAF9F7',
          subtle:  '#F0EDE8',
          border:  '#DDD9D2',
        },
        // Semantic primary — maps to wood.500
        primary: {
          DEFAULT: '#8B5A2B',
          dark:    '#6B4220',
          light:   '#DEC6A0',
          fg:      '#FAF5EF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
