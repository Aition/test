/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#667eea',
        secondary: '#764ba2',
        success: '#27AE60',
        danger: '#E74C3C',
        warning: '#F39C12',
        info: '#3498DB',
        light: '#F8F9FA',
        dark: '#2C3E50',
        muted: '#95A5A6',
        background: '#F5F7FA',
      },
    },
  },
  plugins: [],
}