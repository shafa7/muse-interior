// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  // Enables dark mode based on the 'dark' class applied to the root element
  darkMode: 'class', 
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Defined using a warm, high-end palette
        'bg-light': '#FFFFFF',
        'bg-dark': '#1C1C1E',
        'text-light': '#333333',
        'text-dark': '#EAEAEA',
        'primary': '#B57D5C', // Terracotta / Warm Clay
        'accent': '#E5B888', // Soft Gold
        'card-light': '#F5F5F5',
        'card-dark': '#2C2C2E',
      },
      fontFamily: {
        // Use the custom CSS variables defined in layout.tsx
        serif: ['var(--font-serif)'], // For headings (Playfair Display)
        sans: ['var(--font-sans)'],  // For body text (Inter)
      },
      // Fluid text sizing (Responsive text scaling)
      fontSize: {
        // Base sizing that scales
        'xs': '0.75rem',
        'sm': '0.875rem',
        'base': '1rem', // Default on mobile
        'lg': '1.125rem',
        'xl': '1.25rem',
        '2xl': '1.5rem',
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        // Custom larger sizes that explicitly scale up on larger screens
        '5xl': ['3rem', { lineHeight: '3.5rem' }],
        '6xl': ['4rem', { lineHeight: '4.5rem' }],
      },
    },
  },
  plugins: [],
};
export default config;