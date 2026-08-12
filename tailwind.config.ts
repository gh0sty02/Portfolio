import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'var(--border)',
        input: 'var(--border)',
        ring: 'var(--focus)',
        background: 'var(--surface)',
        foreground: 'var(--fg)',
        primary: {
          DEFAULT: 'var(--fg)',
          foreground: 'var(--surface)',
        },
        secondary: {
          DEFAULT: 'var(--surface-subtle)',
          foreground: 'var(--fg)',
        },
        destructive: {
          DEFAULT: 'oklch(55% 0.2 25)',
          foreground: 'var(--surface)',
        },
        muted: {
          DEFAULT: 'var(--surface-subtle)',
          foreground: 'var(--muted)',
        },
        accent: {
          DEFAULT: 'var(--focus)',
          foreground: 'var(--surface)',
        },
        popover: {
          DEFAULT: 'var(--surface)',
          foreground: 'var(--fg)',
        },
        card: {
          DEFAULT: 'var(--surface)',
          foreground: 'var(--fg)',
        },
        portfolio: {
          bg: 'var(--surface)',
          ink: 'var(--fg)',
          muted: 'var(--muted)',
          line: 'var(--border)',
          paper: 'var(--surface-subtle)',
          accent: 'var(--focus)',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        mono: ['var(--font-mono)', 'monospace'],
        poppins: ['var(--font-poppins)', 'sans-serif'],
        roboto: ['var(--font-roboto-mono)', 'monospace'],
        russo: ['var(--font-russo-one)', 'cursive'],
      },
      container: {
        center: true,
        padding: '2rem',
        screens: {
          '2xl': '1400px',
        },
      },
    },
  },
  plugins: [],
};

export default config;
