/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        linen: '#F5F2EB',
        paper: '#FCFBF8',
        stoneLine: '#DFD9CD',
        stoneSoft: '#ECE7DC',
        pine: {
          DEFAULT: '#244A3D',
          dark: '#18332A',
          light: '#3A6B5A',
          mist: '#E6EFEA',
        },
        clay: {
          DEFAULT: '#C96D52',
          dark: '#A9553D',
          soft: '#F6E7E1',
        },
        ochre: {
          DEFAULT: '#D29B3E',
          soft: '#F7EEDB',
        },
        slateBlue: {
          DEFAULT: '#486882',
          soft: '#E5EDF3',
        },
        ink: {
          DEFAULT: '#182420',
          soft: '#465750',
          muted: '#6B7B74',
        },
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        editorial: '0 1px 0 rgba(24,36,32,0.06), 0 12px 32px -18px rgba(24,36,32,0.16)',
        lift: '0 18px 42px -20px rgba(24,36,32,0.22)',
      },
    },
  },
  plugins: [],
};
