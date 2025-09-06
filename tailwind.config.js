export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f7ff',
          100: '#e0efff',
          200: '#bae1ff',
          300: '#7dcdff',
          400: '#d0dee8',
          500: '#79a1c0',
          600: '#00345d',
          700: '#001f42',
          800: '#001327',
          900: '#000a14',
          950: '#000510'
        },
        brand: {
          'deep': '#001f42',
          'navy': '#00345d', 
          'blue': '#79a1c0',
          'light': '#d0dee8'
        }
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #001f42 0%, #00345d 50%, #79a1c0 100%)',
        'gradient-light': 'linear-gradient(135deg, #d0dee8 0%, #79a1c0 100%)',
        'gradient-card': 'linear-gradient(145deg, rgba(0, 31, 66, 0.1) 0%, rgba(0, 52, 93, 0.05) 100%)'
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' }
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' }
        }
      }
    },
  },
  plugins: [],
}
