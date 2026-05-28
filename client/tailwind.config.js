export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        ink: '#172033',
        mist: '#f6f8fb',
        line: '#e8edf3',
        brand: '#4f46e5',
        coral: '#fb7185',
        mint: '#14b8a6',
        amber: '#f59e0b'
      },
      boxShadow: {
        soft: '0 18px 60px rgba(34, 42, 66, 0.10)',
        card: '0 12px 32px rgba(25, 35, 60, 0.08)'
      }
    }
  },
  plugins: []
};
