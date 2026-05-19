/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#0a0a0f',
          soft: '#11121a',
        },
        // Sara Stack Labs palette
        // - brand     : forest green from the logo, used for the logo mark itself
        // - accent    : vibrant emerald, used for buttons / links / highlights on dark bg
        // - accent-cyan: complementary cool accent for gradients
        // - accent-leaf: brighter leaf green for hover states and inner mark
        brand: '#1f5132',
        accent: {
          DEFAULT: '#10b981',
          cyan: '#22d3ee',
          leaf: '#34d399',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: {
        container: '1120px',
      },
      animation: {
        'gradient-shift': 'gradientShift 8s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2s ease-in-out infinite',
        'fade-up': 'fadeUp 0.6s ease-out both',
      },
      keyframes: {
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        pulseRing: {
          '0%, 100%': { boxShadow: '0 0 0 3px rgba(34, 211, 238, 0.18)' },
          '50%': { boxShadow: '0 0 0 6px rgba(34, 211, 238, 0.08)' },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
