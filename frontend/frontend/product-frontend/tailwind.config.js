/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Waxaan u bixinnay 'sans' font-ka caalamiga ah ee casriga ah
        sans: ['Inter', 'sans-serif'], 
      },
      colors: {
        primary: '#3B82F6',
        secondary: '#8B5CF6',
        dark: '#111827',
      },
    },
  },
  plugins: [],
}