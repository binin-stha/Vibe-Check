/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{ts,tsx,html}",
    "./dist/**/*.{js,html}",
  ],
  theme: {
    extend: {
      colors: {
        'cyber-dark': '#1a0033',
        'cyber-purple': '#3b1e62',
        'cyber-magenta': '#a82be2',
        'cyber-green': '#22b14c',
        'cyber-mint': '#a8ffce',
      },
      backdropBlur: {
        'glass': '16px',
      },
      boxShadow: {
        'glow-green': '0 0 20px rgba(34, 177, 76, 0.5)',
        'glow-magenta': '0 0 20px rgba(168, 43, 226, 0.5)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(34, 177, 76, 0.5)' },
          '50%': { opacity: '0.7', boxShadow: '0 0 40px rgba(34, 177, 76, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}
