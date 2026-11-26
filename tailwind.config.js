/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#17140F', soft: '#3B362E', muted: '#6F685C' },
        paper: '#F7F4EE',
        line: '#E7E0D3',
        night: '#120E0A',
        gold: { DEFAULT: '#E8A33D', light: '#F6C66B', dark: '#B9771E', soft: '#FBF1E0' },
        // chart series (validated: CVD-safe pair, both >= 3:1 on white)
        s1: '#2563EB',
        s2: '#C47F17',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        brand: ['Cinzel', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(23,20,15,0.16)',
        glow: '0 20px 60px -18px rgba(232,163,61,0.55)',
      },
    },
  },
  plugins: [],
};
