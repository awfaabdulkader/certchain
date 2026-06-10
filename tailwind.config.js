/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#121414',
        surface: '#1A1D1F',
        's2': '#212529',
        's3': '#2a2e33',
        primary: '#e3e2e2',
        muted: '#8A8F98',
        blue: '#3B82F6',
        'blue-l': '#60A5FA',
        'blue-d': '#1D4ED8',
        purple: '#8B5CF6',
        'purple-l': '#A78BFA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2.5s ease-in-out infinite',
        'marquee': 'marquee 40s linear infinite',
        'spin-slow': 'spin 25s linear infinite',
        'spin-reverse': 'spinReverse 20s linear infinite',
        'ping-slow': 'ping 3s cubic-bezier(0,0,0.2,1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-18px) rotate(1deg)' },
          '66%': { transform: 'translateY(-8px) rotate(-0.5deg)' },
        },
        glowPulse: {
          '0%,100%': {
            boxShadow:
              '0 0 20px rgba(59,130,246,0.35), 0 0 40px rgba(59,130,246,0.15)',
          },
          '50%': {
            boxShadow:
              '0 0 35px rgba(59,130,246,0.7), 0 0 70px rgba(139,92,246,0.3)',
          },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        spinReverse: {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'gradient-hero':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(59,130,246,0.15) 0%, transparent 60%)',
        'gradient-cta':
          'linear-gradient(135deg, #1e3a5f 0%, #2d1b69 50%, #1a1d1f 100%)',
        'gradient-text':
          'linear-gradient(90deg, #3B82F6 0%, #8B5CF6 50%, #60A5FA 100%)',
        'gradient-border':
          'linear-gradient(135deg, rgba(59,130,246,0.5), rgba(139,92,246,0.5))',
        'card-glow':
          'radial-gradient(ellipse at top, rgba(59,130,246,0.1) 0%, transparent 60%)',
      },
      boxShadow: {
        'glow-blue': '0 0 30px rgba(59,130,246,0.4), 0 0 60px rgba(59,130,246,0.15)',
        'glow-purple': '0 0 30px rgba(139,92,246,0.4)',
        'glow-sm': '0 0 12px rgba(59,130,246,0.35)',
        card: '0 4px 24px rgba(0,0,0,0.5), 0 1px 3px rgba(0,0,0,0.4)',
        'card-lg': '0 20px 60px rgba(0,0,0,0.5)',
        inner: 'inset 0 1px 0 rgba(255,255,255,0.06)',
      },
      backdropBlur: {
        xs: '2px',
        nav: '20px',
      },
    },
  },
  plugins: [],
}
