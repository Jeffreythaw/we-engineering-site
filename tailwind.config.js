/** @type {import('tailwindcss').Config} */
const forms = require('@tailwindcss/forms');
const typography = require('@tailwindcss/typography');
const aspectRatio = require('@tailwindcss/aspect-ratio');
const containerQueries = require('@tailwindcss/container-queries');
const scrollbarHide = require('tailwind-scrollbar-hide');
const animate = require('tailwindcss-animate');
const debugScreens = require('tailwindcss-debug-screens');
const flip = require('tailwindcss-flip');

module.exports = {
  darkMode: 'class',
  content: ["./src/**/*.{js,jsx,ts,tsx,html}"],
  safelist: [
    'text-primary',
    'text-accent',
    'text-success',
    'text-warning',
    'text-danger',
    'bg-primary',
    'bg-primary-dark',
    'bg-accent',
    'bg-bg-alt',
    'border-border',
  ],
  theme: {
    extend: {
      colors: {
        // Semantic colours follow CSS vars so light/dark toggle works (class strategy).
        primary: "var(--color-primary)",
        "primary-dark": "var(--color-primary-dark)",
        accent: "var(--color-accent)",
        "on-primary": "var(--color-on-primary)",
        bg: "var(--color-bg)",
        "bg-alt": "var(--color-bg-alt)",
        surface: "var(--color-surface)",
        ink: "var(--color-text)",
        muted: "var(--color-text-muted)",
        border: "var(--color-border)",
        "info-bg": "var(--color-info-bg)",
        success: "var(--color-success)",
        warning: "var(--color-warning)",
        danger: "var(--color-danger)",
        // legacy aliases used in older pages
        secondary: "var(--color-primary-dark)",
        light: "var(--color-bg-alt)",
        graybg: "var(--color-bg-alt)",
      },
      maxWidth: {
        content: "1200px",
        "7xl": "1200px",
      },
      fontFamily: {
        sans: [
          "Segoe UI",
          "-apple-system",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      fontSize: {
        hero: ["2.25rem", { lineHeight: "1.15" }],
        "hero-sm": ["1.75rem", { lineHeight: "1.2" }],
        section: ["1.625rem", { lineHeight: "1.25" }],
        "section-sm": ["1.375rem", { lineHeight: "1.3" }],
        card: ["1.125rem", { lineHeight: "1.35" }],
      },
      boxShadow: {
        card: "0 1px 3px rgba(16, 42, 67, 0.08)",
      },
      borderRadius: {
        card: "12px",
        button: "8px",
      },
      spacing: {
        section: "4rem",
        "section-sm": "2.5rem",
      },
      minHeight: {
        touch: "44px",
      },
      screens: {
        xs: "480px",
      },
      animation: {
        fade: "fade 0.6s ease-out forwards",
        slideup: "slideup 0.5s ease-out forwards",
      },
      keyframes: {
        fade: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        slideup: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  corePlugins: {
    direction: false,
  },
  plugins: [
    forms,
    typography,
    aspectRatio,
    containerQueries,
    scrollbarHide,
    animate,
    debugScreens,
    flip,
  ],
};
