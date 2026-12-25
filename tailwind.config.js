/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FFFFFF',
          100: '#F8F7F5',
          200: '#E5E5E5',
          300: '#CCCCCC',
          400: '#999999',
          500: '#666666',
          600: '#333333',
          700: '#1A1A1A',
          800: '#0D0D0D',
          900: '#000000',
        },
        dark: {
          DEFAULT: '#000000',
          surface: '#0A0A0A',
          muted: '#1A1A1A',
        },
        accent: {
          DEFAULT: '#000000',
          hover: '#262626',
          light: '#F8F7F5',
        },
        packshot: '#F8F7F5',
        muted: '#999999'
      },
      fontFamily: {
        serif: ['"Helvetica Neue"', 'Helvetica', 'Arial', '"Cairo"', 'sans-serif'],
        sans: ['"Helvetica Neue"', 'Helvetica', 'Arial', '"Tajawal"', '"Cairo"', 'sans-serif'],
      },
      boxShadow: {
        'glass': 'none',
        'luxury': 'none',
        'floating': 'none',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'shimmer': 'shimmer 2s infinite linear',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
