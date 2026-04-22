import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary: Deep olive green — nature, terroir, authenticity
        olive: {
          50: '#f4f7f2',
          100: '#e8efe3',
          200: '#d5dfc9',
          300: '#b8ca9f',
          400: '#96b073',
          500: '#7a9a52',
          600: '#5c7a3e',
          700: '#4a6741',
          800: '#3d5236',
          900: '#34452f',
          950: '#1a2318',
        },
        // Secondary: Terracotta / burnt sienna — artisanat, chaleur
        terracotta: {
          50: '#fdf3ef',
          100: '#fce4d9',
          200: '#f8c9b3',
          300: '#f2a582',
          400: '#eb7a50',
          500: '#c4704f',
          600: '#b05a3d',
          700: '#934733',
          800: '#783b2e',
          900: '#633328',
          950: '#351913',
        },
        // Accent: Gold / honey — premium, miel, qualité
        gold: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#d4a853',
          500: '#c49a3c',
          600: '#a67c2e',
          700: '#8a6426',
          800: '#725022',
          900: '#5f4120',
          950: '#35210e',
        },
        // Cream: Warm beige backgrounds
        cream: {
          50: '#fdfcfa',
          100: '#faf7f0',
          200: '#f5efe3',
          300: '#ede3d1',
          400: '#e0d1b8',
          500: '#d4be9c',
          600: '#c4a882',
          700: '#a88d6c',
          800: '#8a7359',
          900: '#715f4a',
          950: '#3d3125',
        },
        // Rose: For beauty & personal care
        rose: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
          950: '#4c0519',
        },
        // Keep legacy names for backward compatibility
        primary: {
          50: '#f4f7f2',
          100: '#e8efe3',
          200: '#d5dfc9',
          300: '#b8ca9f',
          400: '#96b073',
          500: '#7a9a52',
          600: '#5c7a3e',
          700: '#4a6741',
          800: '#3d5236',
          900: '#34452f',
        },
        secondary: {
          50: '#fdfcfa',
          100: '#ede3d1',
          200: '#d4be9c',
          300: '#a88d6c',
          400: '#8a7359',
          500: '#715f4a',
          600: '#5f4a38',
          700: '#4a3828',
          800: '#3d2e20',
          900: '#2d2118',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        arabic: ['Noto Sans Arabic', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in-down': 'fadeInDown 0.4s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.3s ease-out forwards',
        'shimmer': 'shimmer 2s infinite linear',
        'float': 'float 3s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 30px -5px rgba(0, 0, 0, 0.04)',
        'strong': '0 10px 40px -10px rgba(0, 0, 0, 0.15)',
        'glow': '0 0 20px rgba(122, 154, 82, 0.3)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': 'linear-gradient(135deg, rgba(74, 103, 65, 0.9) 0%, rgba(52, 69, 47, 0.85) 100%)',
        'warm-gradient': 'linear-gradient(135deg, #fdfcfa 0%, #faf7f0 50%, #f5efe3 100%)',
        'terracotta-gradient': 'linear-gradient(135deg, #c4704f 0%, #934733 100%)',
        'olive-gradient': 'linear-gradient(135deg, #7a9a52 0%, #4a6741 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config
