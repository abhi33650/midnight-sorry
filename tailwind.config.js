/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#080B18',
          900: '#10152B',
          800: '#181F3D',
          700: '#242D56',
        },
        cosmic: {
          violet: '#8B5CF6',
          indigo: '#6366F1',
          sky: '#38BDF8',
          lavender: '#C4B5FD',
          text: '#F8FAFC',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 24px 80px rgba(4, 6, 18, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
        orb: '0 0 80px rgba(139, 92, 246, 0.42), 0 0 140px rgba(56, 189, 248, 0.2)',
        glow: '0 0 28px rgba(139, 92, 246, 0.45)',
      },
    },
  },
  plugins: [],
};
