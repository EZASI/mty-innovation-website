/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: { 
          start: '#6A0DAD', 
          end: '#FF2E93', 
          accent: '#00C2FF' 
        },
        surface: { 
          base: '#0B0B12', 
          raised: '#11121A', 
          overlay: '#0B0B12CC' 
        },
        text: { 
          high: '#F7F8FA', 
          med: '#C8CDD6', 
          low: '#9CA3AF' 
        },
      },
      borderRadius: { 
        xl2: '1.25rem' 
      },
      boxShadow: {
        soft: '0 6px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.02)',
        glow: '0 0 0 1px rgba(0,194,255,0.35), 0 10px 30px rgba(106,13,173,0.25)',
      },
      spacing: { 
        pageY: '9rem', 
        pageYmd: '7rem' 
      },
      fontFamily: {
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { 'box-shadow': '0 0 20px rgba(106, 13, 173, 0.5)' },
          '100%': { 'box-shadow': '0 0 30px rgba(106, 13, 173, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}
