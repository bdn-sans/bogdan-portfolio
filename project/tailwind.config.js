/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          DEFAULT: '#0B0C12',
          surface: '#151621',
          raised: '#1C1E2B',
          border: '#262838',
        },
        violet: {
          glow: '#9875FF',
          soft: '#B7A4FF',
        },
        ink: {
          primary: '#F4F2FA',
          muted: '#A3A1B0',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-landscape':
          "linear-gradient(to bottom, rgba(11,12,18,0.35) 0%, rgba(11,12,18,0.55) 55%, #0B0C12 100%), url('https://images.pexels.com/photos/376368/pexels-photo-376368.jpeg?auto=compress&cs=tinysrgb&w=1920')",
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s ease-out both',
        'float-slow': 'float-slow 7s ease-in-out infinite',
      },
      boxShadow: {
        glow: '0 0 40px rgba(152, 117, 255, 0.25)',
        'glow-lg': '0 0 80px rgba(152, 117, 255, 0.35)',
      },
    },
  },
  plugins: [],
};
