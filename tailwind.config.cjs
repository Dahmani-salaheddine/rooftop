module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#ff6347', // Example primary color
        secondary: '#2c3e50', // Example secondary color
      },
      fontFamily: {
        sans: ['Helvetica Neue', 'Arial', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
      backgroundImage: {
        'hero-pattern': "url('/path/to/your/image.jpg')", // Example background image
      },
    },
  },
  plugins: [],
}