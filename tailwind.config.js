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
          50: '#F7F1E8',
          100: '#EFE9DF',
          200: '#E1DCD3',
          300: '#D4CFC6',
          400: '#8E8A82',
          500: '#5C6F5D',
          600: '#4A4741',
          700: '#35332F',
          800: '#252422',
          900: '#1C1B1A',
        },
        dark: {
          DEFAULT: '#1C1B1A',
          surface: '#1C1B1A',
          muted: '#2D2B28',
        },
        accent: {
          DEFAULT: '#5C6F5D',
          hover: '#4B5C4C',
          light: '#CED4B8',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.08)',
        'luxury': '0 20px 50px -10px rgba(0, 0, 0, 0.12)',
        'floating': '0 12px 40px rgba(0, 0, 0, 0.15)',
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
