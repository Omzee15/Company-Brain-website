/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './docs/**/*.html', './src/**/*.{ts,js}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0c0f',
        panel: '#111318',
        border: '#22252c',
        accent: '#5b8cff',
        accent2: '#8f6bff'
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Inter', 'Segoe UI', 'sans-serif'],
        mono: ['"SF Mono"', 'Menlo', 'ui-monospace', 'monospace']
      }
    }
  },
  plugins: []
}
