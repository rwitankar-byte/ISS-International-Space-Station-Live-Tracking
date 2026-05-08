/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        panel: '0 18px 45px rgba(15, 23, 42, 0.08)',
      },
      colors: {
        mission: {
          blue: '#2563eb',
          green: '#16a34a',
          orange: '#f97316',
          red: '#ef4444',
          purple: '#6366f1',
        },
      },
    },
  },
  plugins: [],
};
