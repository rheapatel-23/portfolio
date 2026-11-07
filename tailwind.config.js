/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#FAF7F2',
        surface: {
          DEFAULT: '#FFFFFF',
          cream: '#FFFDF9',
          border: '#EFE8DE',
          muted: '#6E655E',
          text: '#221E1B'
        },
        brand: {
          coral: '#FF6B6B',
          peach: '#FFA07A',
          mango: '#FFB347',
          mint: '#2EC4B6',
          teal: '#20B2AA',
          cyan: '#00B4D8',
          lavender: '#9D4EDD',
          violet: '#7B2CBF',
          butter: '#FFD166'
        }
      },
      fontFamily: {
        display: ['"Outfit"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      boxShadow: {
        'clay': '0 14px 32px -6px rgba(160, 140, 120, 0.16), 0 4px 10px -2px rgba(160, 140, 120, 0.08)',
        'clay-hover': '0 22px 40px -8px rgba(160, 140, 120, 0.25), 0 8px 18px -4px rgba(160, 140, 120, 0.14)',
        'pill': '0 6px 18px -3px rgba(160, 140, 120, 0.15)',
        'glow-coral': '0 10px 30px -4px rgba(255, 107, 107, 0.4)',
        'glow-mint': '0 10px 30px -4px rgba(46, 196, 182, 0.4)',
        'glow-violet': '0 10px 30px -4px rgba(157, 78, 221, 0.4)',
        'glow-mango': '0 10px 30px -4px rgba(255, 179, 71, 0.4)'
      }
    },
  },
  plugins: [],
}
