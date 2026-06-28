/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8F2',
        coral: '#FF6B6B',
        violet: '#845EF7',
        flame: '#FF8A3D',
        mint: '#51CF66',
        ink: '#2B2434',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(132, 94, 247, 0.25)',
        'soft-coral': '0 12px 32px -10px rgba(255, 107, 107, 0.35)',
        'soft-flame': '0 12px 32px -10px rgba(255, 138, 61, 0.40)',
        lift: '0 18px 40px -14px rgba(43, 36, 52, 0.22)',
      },
      backgroundImage: {
        'sunset': 'linear-gradient(135deg, #FF6B6B 0%, #845EF7 100%)',
        'sunset-soft': 'linear-gradient(135deg, #FF8A8A 0%, #9C7BFF 100%)',
      },
      keyframes: {
        'flame-pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.12)', opacity: '0.92' },
        },
      },
      animation: {
        'flame-pulse': 'flame-pulse 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
