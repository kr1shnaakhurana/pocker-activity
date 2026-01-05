/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        discord: {
          primary: '#5865F2',
          secondary: '#4752C4',
          dark: '#2C2F33',
          darker: '#23272A',
          light: '#99AAB5'
        },
        poker: {
          green: '#0F5132',
          gold: '#FFD700',
          red: '#DC3545',
          blue: '#0D6EFD'
        }
      },
      fontFamily: {
        'discord': ['Whitney', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif']
      },
      animation: {
        'card-deal': 'cardDeal 0.5s ease-out',
        'chip-toss': 'chipToss 0.3s ease-out',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      },
      keyframes: {
        cardDeal: {
          '0%': { transform: 'translateY(-100px) rotate(180deg)', opacity: '0' },
          '100%': { transform: 'translateY(0) rotate(0deg)', opacity: '1' }
        },
        chipToss: {
          '0%': { transform: 'scale(0.8) translateY(10px)', opacity: '0.8' },
          '100%': { transform: 'scale(1) translateY(0)', opacity: '1' }
        }
      }
    },
  },
  plugins: [],
}