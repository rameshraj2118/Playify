import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#05070b',
        coal: '#0b0f14',
        graphite: '#141922',
        fog: '#a7b0c0',
        acid: '#1ed760',
        mint: '#6ee7b7',
        berry: '#fb7185',
      },
      boxShadow: {
        glow: '0 24px 80px rgba(30, 215, 96, 0.18)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [forms],
};
