/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#700702', // The new primary deep red
        'brand-red': '#E4002B',     // Keep original for accents/buttons
        'brand-dark': '#2a0000',    // Darker shade for gradients
        'brand-black': '#1A1A1A',
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'cultural-pattern': "url('/pattern-bg.svg')", // Placeholder
      }
    },
  },
  plugins: [],
}
