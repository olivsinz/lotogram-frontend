const colors = require("tailwindcss/colors");
const plugin = require('tailwindcss/plugin')

module.exports = {
  content: ["./public/**/*.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    groupLevel: 10,
    groupScope: "scope",
    groupVariants: ["hover", "focus"],
    extend: {},
    container: {
      center: true,
    },
    colors: {
      blue: colors.blue,
      cyan: colors.cyan,
      teal: colors.teal,
      pink: colors.pink,
      yellow: colors.amber,
      purple: colors.violet,
      transparent: "transparent",
      current: "currentColor",
      black: colors.black,
      white: colors.white,
      sky: colors.sky,
      violet: colors.violet,
      zinc: colors.zinc,
      fuchsia: colors.fuchsia,
      indigo: {
        '50': 'var(--indigo-50)',
        '100': 'var(--indigo-100)',
        '200': 'var(--indigo-200)',
        '300': 'var(--indigo-300)',
        '400': 'var(--indigo-400)',
        '500': 'var(--indigo-500)',
        '600': 'var(--indigo-600)',
        '700': 'var(--indigo-700)',
        '800': 'var(--indigo-800)',
        '900': 'var(--indigo-900)',
        '950': 'var(--indigo-950)',
      },
      dark: colors.zinc,
      gray: colors.zinc,
      red: colors.rose,
      green: colors.green,
      lime: colors.lime,
      orange: colors.orange,
      slate: colors.slate
    },
  },
  plugins: [require("@tailwindcss/line-clamp"), plugin(function ({ addUtilities, addComponents, e, prefix, config }) {
    const newUtilities = {
      '.horizontal-tb': {
        writingMode: 'horizontal-tb',
      },
      '.vertical-rl': {
        writingMode: 'vertical-rl'
      },
      '.vertical-lr': {
        writingMode: 'vertical-lr'
      }
    }
    addUtilities(newUtilities)
  })],
};
