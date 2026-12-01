/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FFFFFF',
        surface: '#FFFFFF',
        mint: '#A7E6C3',
        'light-mint': '#E6F8EF',
        'surface-subtle': '#E6F8EF',
        'surface-warm': '#E6F8EF',
        'surface-dark': '#004D4D',
        'surface-dark-card': '#0E7C7B',
        'surface-dark-hover': '#0E7C7B',
        foreground: '#004D4D',
        'foreground-muted': '#315F5D',
        'foreground-subtle': '#4E7471',
        accent: {
          DEFAULT: '#0E7C7B',
          hover: '#004D4D',
          light: '#E6F8EF',
          border: '#A7E6C3',
          muted: 'rgba(14, 124, 123, 0.12)',
        },
        sage: {
          DEFAULT: '#0E7C7B',
          light: '#E6F8EF',
          border: '#A7E6C3',
          muted: 'rgba(14, 124, 123, 0.12)',
        },
        border: 'rgba(0, 77, 77, 0.10)',
        'border-medium': 'rgba(0, 77, 77, 0.18)',
        'border-dark': 'rgba(255, 255, 255, 0.08)',
        'border-dark-medium': 'rgba(255, 255, 255, 0.12)',
      },
      fontFamily: {
        serif: ['Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      },
      letterSpacing: {
        'widest-2': '0.18em',
      },
      opacity: {
        // Non-standard / leading-zero opacity values used throughout the UI.
        // Tailwind's default opacity scale only covers multiples of 5 with no
        // leading zero, so these string keys are required for classes like
        // `border-white/08`, `bg-white/06`, `to-white/03`, and `border-foreground/12`
        // to actually emit CSS instead of silently rendering nothing.
        '03': '0.03',
        '05': '0.05',
        '06': '0.06',
        '08': '0.08',
        '12': '0.12',
      },
      boxShadow: {
        'xs': '0 1px 2px 0 rgba(0, 0, 0, 0.04)',
        'sm': '0 1px 4px 0 rgba(0, 0, 0, 0.06)',
        'md': '0 4px 12px -2px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.04)',
        'lg': '0 12px 32px -4px rgba(0, 0, 0, 0.10), 0 4px 12px -2px rgba(0, 0, 0, 0.04)',
        'xl': '0 24px 48px -8px rgba(0, 0, 0, 0.14), 0 8px 20px -4px rgba(0, 0, 0, 0.06)',
        // Named elevation tokens used across cards, modals and sticky bars.
        // These were referenced ~80 times but never defined, so every element
        // using them rendered flat. Values sit on the same soft, warm elevation scale.
        'subtle': '0 1px 3px 0 rgba(15, 16, 18, 0.05), 0 1px 2px -1px rgba(15, 16, 18, 0.04)',
        'card': '0 4px 16px -4px rgba(15, 16, 18, 0.08), 0 2px 6px -2px rgba(15, 16, 18, 0.05)',
        'elevated': '0 16px 40px -8px rgba(15, 16, 18, 0.16), 0 6px 16px -4px rgba(15, 16, 18, 0.08)',
        'accent': '0 8px 28px -6px rgba(0, 77, 77, 0.20)',
        'glow-accent': '0 0 32px -6px rgba(14, 124, 123, 0.20)',
        'glow-sage': '0 0 32px -6px rgba(14, 124, 123, 0.16)',
        'inner-top': 'inset 0 1px 0 0 rgba(255,255,255,0.08)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}

