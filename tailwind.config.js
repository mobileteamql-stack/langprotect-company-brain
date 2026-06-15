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
        // LangProtect brand palette
        void:    '#040B14',   // deepest background
        abyss:   '#071A2B',   // surface/cards
        slate:   '#0D2740',   // borders / subtle bg
        teal:    '#2DD4BF',   // primary accent — the "shield pulse"
        cyan:    '#67E8F9',   // secondary highlight
        amber:   '#F59E0B',   // warning / gold tier
        crimson: '#EF4444',   // danger / breach
        snow:    '#F0F9FF',   // body text
        mist:    '#94A3B8',   // secondary text
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body:    ['var(--font-body)',    'system-ui', 'sans-serif'],
        mono:    ['var(--font-mono)',    'monospace'],
      },
      animation: {
        'pulse-slow':  'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan':        'scan 3s ease-in-out infinite',
        'float':       'float 6s ease-in-out infinite',
        'glow-teal':   'glowTeal 2s ease-in-out infinite alternate',
      },
      keyframes: {
        scan: {
          '0%, 100%': { transform: 'translateY(-100%)', opacity: '0' },
          '50%':      { transform: 'translateY(100%)',  opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        glowTeal: {
          from: { boxShadow: '0 0 8px #2DD4BF44, 0 0 20px #2DD4BF22' },
          to:   { boxShadow: '0 0 16px #2DD4BF88, 0 0 40px #2DD4BF44' },
        },
      },
      backgroundImage: {
        'grid-void':    "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232DD4BF' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
