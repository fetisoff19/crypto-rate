/** @type {import('tailwindcss').Config} */
import daisyui from 'daisyui'
import config from 'tailwindcss/defaultTheme'

export default {
  darkMode: 'class',
  content: ['./src/**/*.{tsx,ts,jsx,js}'],
  theme: {
    // extend: {
    //   dropShadow: {
    //     'xl': '0 0 0.5px rgba(255, 255, 255, 1)',
    //   },
    //   fontFamily: {
    //     logo: ['Russo One', ...config.fontFamily.sans]
    //   }
    // },
  },
  plugins: [
    daisyui,
  ],
  daisyui: {
    themes: [
      'dark',
    ],
  },
}

