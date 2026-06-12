/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#09070f',
        violetGlow: '#8b5cf6',
        neon: '#c084fc',
      },
      boxShadow: {
        glow: '0 0 45px rgba(168, 85, 247, 0.35)',
        soft: '0 24px 80px rgba(15, 10, 35, 0.18)',
      },
      backgroundImage: {
        'radial-dark':
          'radial-gradient(circle at top left, rgba(168, 85, 247, 0.32), transparent 34%), radial-gradient(circle at 80% 20%, rgba(79, 70, 229, 0.26), transparent 30%), linear-gradient(135deg, #09070f 0%, #140a24 48%, #07050d 100%)',
      },
      animation: {
        borderSpin: 'borderSpin 8s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        borderSpin: {
          to: { transform: 'rotate(360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-16px)' },
        },
      },
    },
  },
  plugins: [
    ({ addVariant }) => {
      addVariant('light', '.light &');
    },
  ],
};
