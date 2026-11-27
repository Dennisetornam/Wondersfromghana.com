/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      screens: {
        xs: '375px',
      },
      colors: {
        // Ghana flag — series anchor
        volta: {
          red: '#E63946',
          gold: '#F4B400',
          green: '#0F7A2E',
          star: '#0A0A0A',
        },
        // Underwater palette
        deep: '#0A2540',
        river: '#1F8A8A',
        shallow: '#7DD3D8',
        bubble: '#E8F4F8',
        sand: '#E8C896',
        paper: '#FBF7F0',
        // Book accents
        wish: {
          coral: '#FF8FA3',
          magenta: '#D14B8F',
        },
        prayer: {
          pearl: '#F8E6E0',
          aubergine: '#6B3A8A',
          lily: '#FAD0DA',
        },
        miracle: {
          whale: '#8BA9C1',
          coral: '#D96A6E',
          throat: '#5BA8A8',
          gold: '#F5C842',
        },
        // Book IV — One Happy Family: Play Day! (pink cover)
        family: {
          pink: '#F7A8D8',
          rose: '#C2338A',
          blush: '#FDE3F1',
        },
        ink: {
          90: '#0A0A0A',
          70: '#3A3A3A',
          50: '#6B6B6B',
        },
        line: '#E5E0D6',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        fancy: ['Caprasimo', 'Fraunces', 'Georgia', 'serif'],
        playful: ['"Bagel Fat One"', 'Impact', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-hero': 'clamp(2.75rem, 8vw, 6.5rem)',
        'display-2': 'clamp(2.25rem, 6vw, 5rem)',
        'book-title': 'clamp(2rem, 5vw, 3.75rem)',
        h1: 'clamp(1.75rem, 4vw, 2.75rem)',
        h2: 'clamp(1.5rem, 3vw, 2.25rem)',
        h3: 'clamp(1.25rem, 2vw, 1.5rem)',
        'body-lg': 'clamp(1.0625rem, 1.3vw, 1.25rem)',
      },
      letterSpacing: {
        tightest: '-0.04em',
        'display-tight': '-0.02em',
      },
      lineHeight: {
        display: '1.05',
        tight: '1.15',
      },
      maxWidth: {
        container: '1280px',
        prose: '68ch',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        rise: 'rise 8s linear infinite',
        sparkle: 'sparkle 2.4s ease-in-out infinite',
        sway: 'sway 7s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        rise: {
          '0%': { transform: 'translateY(20vh)', opacity: '0' },
          '15%': { opacity: '0.8' },
          '85%': { opacity: '0.8' },
          '100%': { transform: 'translateY(-110vh)', opacity: '0' },
        },
        sparkle: {
          '0%,100%': { transform: 'scale(0.7)', opacity: '0.2' },
          '50%': { transform: 'scale(1.2)', opacity: '1' },
        },
        sway: {
          '0%,100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(10, 37, 64, 0.25)',
        glow: '0 0 80px -20px rgba(245, 200, 66, 0.55)',
        book: '0 30px 60px -20px rgba(10, 37, 64, 0.45), 0 18px 36px -18px rgba(10, 37, 64, 0.35)',
        gold: '0 12px 32px -10px rgba(244, 180, 0, 0.55)',
      },
      backgroundImage: {
        'gradient-deep': 'linear-gradient(180deg, #0A2540 0%, #1F8A8A 100%)',
        'gradient-dawn': 'linear-gradient(180deg, #1F8A8A 0%, #7DD3D8 100%)',
        'gradient-shore': 'linear-gradient(180deg, #7DD3D8 0%, #FBF7F0 100%)',
        'gradient-prayer': 'linear-gradient(180deg, #1F8A8A 0%, #6B3A8A 100%)',
        'gradient-miracle': 'linear-gradient(180deg, #0A2540 0%, #D96A6E 50%, #F5C842 100%)',
        'gradient-paper': 'linear-gradient(180deg, #FBF7F0 0%, #F8E6E0 100%)',
        'flag-stripes': 'linear-gradient(180deg, #E63946 0%, #E63946 33%, #F4B400 33%, #F4B400 66%, #0F7A2E 66%, #0F7A2E 100%)',
      },
    },
  },
  plugins: [],
};
