/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 80%, 50%)',
        accent: 'hsl(160, 80%, 50%)',
        bg: 'hsl(220, 15%, 10%)',
        surface: 'hsl(220, 15%, 15%)',
        text: 'hsl(210, 15%, 95%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 50%, 10%, 0.3)',
      },
    },
  },
  plugins: [],
}