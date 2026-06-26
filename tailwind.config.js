/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#f8fafc',
          surface: '#ffffff',
          raised: '#f1f5f9',
          line: '#e2e8f0',
        },
        signal: {
          amber: '#2563eb',
          'amber-dim': '#1d4ed8',
        },
        packet: {
          teal: '#10b981',
          'teal-dim': '#059669',
        },
        text: {
          high: '#111827',
          muted: '#4b5563',
          faint: '#6b7280',
        },
      },
      fontFamily: {
        display: ['var(--font-sora)', 'Sora', 'sans-serif'],
        mono: ['var(--font-plex-mono)', 'IBM Plex Mono', 'monospace'],
      },
      maxWidth: {
        shell: '1280px',
      },
      keyframes: {
        'rise-in': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'packet-travel': {
          '0%': { offsetDistance: '0%', opacity: '0' },
          '8%': { opacity: '1' },
          '92%': { opacity: '1' },
          '100%': { offsetDistance: '100%', opacity: '0' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.45', transform: 'scale(0.85)' },
        },
      },
      animation: {
        'rise-in': 'rise-in 280ms cubic-bezier(0.16, 1, 0.3, 1) both',
        'pulse-dot': 'pulse-dot 2.4s ease-in-out infinite',
      },
      transitionTimingFunction: {
        'ease-out-micro': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'ease-inout-structural': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
    },
  },
  plugins: [],
};
