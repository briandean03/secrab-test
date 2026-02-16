/** @type {import('tailwindcss').Config} */
import forms from '@tailwindcss/forms';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {

      colors: {
        primary: {
          50: '#F0FFFF',
          100: '#E0FFFF',
          200: '#C0FFFF',
          300: '#A0FFFF',
          400: '#80FFFF',
          500: '#40E0D0',
          600: '#20B2AA',
          700: '#008B8B',
          800: '#006666',
          900: '#004040',
          950: '#002020',
        }
      },
      backgroundImage: {
        'metallic-light': 'linear-gradient(145deg, #ffffff 0%, #f3f4f6 100%)',
        'metallic-dark': 'linear-gradient(145deg, #1f2937 0%, #111827 100%)',
        'metallic-card': 'linear-gradient(145deg, rgba(255,255,255,0.9) 0%, rgba(243,244,246,0.9) 100%)',
        'metallic-card-dark': 'linear-gradient(145deg, rgba(31,41,55,0.9) 0%, rgba(17,24,39,0.9) 100%)',
      },
      boxShadow: {
        'metallic': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), inset 0 1px 2px 0 rgba(255, 255, 255, 0.3)',
        'metallic-dark': '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)',
      },
    },
  },
  plugins: [
    forms,
  ],
};