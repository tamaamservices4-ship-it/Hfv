/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8F1',
        coral: {
          50: '#FFF1F2',
          100: '#FFE1E4',
          200: '#FFC3CA',
          300: '#FF96A4',
          400: '#FF6B81',
          500: '#FF4D6D',
          600: '#F22B53',
          700: '#D11A40',
          800: '#A91635',
          900: '#7E1330',
        },
        indigo: {
          50: '#F0F1FF',
          100: '#E1E3FF',
          200: '#C3C7FF',
          300: '#9CA1FF',
          400: '#7B7FF7',
          500: '#5B5FEF',
          600: '#4347D9',
          700: '#3436B0',
          800: '#282A8A',
          900: '#1F2169',
        },
        sunny: {
          50: '#FFFBEB',
          100: '#FFF4C6',
          200: '#FFE88A',
          300: '#FFD954',
          400: '#FFC845',
          500: '#FFB627',
          600: '#F0991A',
          700: '#C77313',
          800: '#9C5816',
          900: '#7E4717',
        },
        mint: {
          50: '#E9FFFA',
          100: '#C7FFF1',
          200: '#92FFE3',
          300: '#56F4D2',
          400: '#1FCBA3',
          500: '#0FAF8E',
          600: '#0B8C73',
          700: '#0C6F5D',
          800: '#0E594C',
          900: '#0F4A40',
        },
        ink: {
          50: '#F4F5F8',
          100: '#E6E7EE',
          200: '#C5C7D6',
          300: '#9A9DB5',
          400: '#6E7191',
          500: '#4F5273',
          600: '#3A3C5A',
          700: '#2B2D45',
          800: '#1E1F33',
          900: '#1A1B2E',
        },
      },
      fontFamily: {
        display: ['"Baloo 2"', 'cursive'],
        body: ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(26, 27, 46, 0.18)',
        glow: '0 0 0 4px rgba(255, 77, 109, 0.15)',
        card: '0 8px 24px -8px rgba(26, 27, 46, 0.15)',
        premium:
          '0 1px 2px rgba(26,27,46,0.04), 0 4px 8px rgba(26,27,46,0.04), 0 12px 24px -6px rgba(26,27,46,0.10), 0 30px 60px -20px rgba(26,27,46,0.16)',
        'coral-glow': '0 18px 50px -12px rgba(255, 77, 109, 0.55)',
        'indigo-glow': '0 18px 50px -12px rgba(91, 95, 239, 0.5)',
        'mint-glow': '0 18px 50px -12px rgba(31, 203, 163, 0.5)',
        'inner-light': 'inset 0 1px 0 0 rgba(255,255,255,0.6)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(4deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(-3deg)' },
        },
        spinSlow: {
          to: { transform: 'rotate(360deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blob: {
          '0%, 100%': { borderRadius: '42% 58% 70% 30% / 45% 45% 55% 55%' },
          '50%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        popIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        auroraMove: {
          '0%': { transform: 'translate3d(0,0,0) scale(1)' },
          '33%': { transform: 'translate3d(4%, -6%, 0) scale(1.1)' },
          '66%': { transform: 'translate3d(-4%, 4%, 0) scale(0.95)' },
          '100%': { transform: 'translate3d(0,0,0) scale(1)' },
        },
        sheen: {
          '0%': { transform: 'translateX(-150%) skewX(-20deg)' },
          '100%': { transform: 'translateX(250%) skewX(-20deg)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.08)' },
        },
        floatTilt: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(2deg)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        floatSlow: 'floatSlow 9s ease-in-out infinite',
        spinSlow: 'spinSlow 18s linear infinite',
        marquee: 'marquee 28s linear infinite',
        blob: 'blob 10s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        wiggle: 'wiggle 1.2s ease-in-out infinite',
        popIn: 'popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'gradient-shift': 'gradientShift 6s ease infinite',
        aurora: 'auroraMove 18s ease-in-out infinite',
        'aurora-slow': 'auroraMove 26s ease-in-out infinite',
        sheen: 'sheen 1.1s ease-out',
        'glow-pulse': 'glowPulse 5s ease-in-out infinite',
        'float-tilt': 'floatTilt 7s ease-in-out infinite',
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(26,27,46,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(26,27,46,0.04) 1px, transparent 1px)',
        'mesh-light':
          'radial-gradient(at 18% 18%, rgba(255,77,109,0.18) 0px, transparent 45%), radial-gradient(at 82% 12%, rgba(91,95,239,0.16) 0px, transparent 45%), radial-gradient(at 70% 80%, rgba(255,200,69,0.16) 0px, transparent 45%), radial-gradient(at 22% 78%, rgba(31,203,163,0.14) 0px, transparent 45%)',
        'shine-overlay':
          'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.55) 48%, transparent 66%)',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
