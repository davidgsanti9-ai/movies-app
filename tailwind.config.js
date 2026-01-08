/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./App.tsx",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./presentation/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {

      colors: {
        primary: '#49129C',
        secondary: {
          DEFAULT: '#B40086',
          100: '#C51297',
          200: '#831266',
        },

        tertiary: '#EF2967'
      },



      fontFamily: {
        'Montserrat-Black': ['Montserrat-Black', 'sans-serif'],
        'Montserrat-Bold': ['Montserrat-Bold', 'sans-serif'],
        'Montserrat-Light': ['Montserrat-Light', 'sans-serif'],
        'Montserrat-Medium': ['Montserrat-Medium', 'sans-serif'],
        'Montserrat-Regular': ['Montserrat-Regular', 'sans-serif'],
        'Montserrat-Thin': ['Montserrat-Thin', 'sans-serif'],
        'Poppins-Black': ['Poppins-Black', 'sans-serif'],
        'Poppins-Bold': ['Poppins-Bold', 'sans-serif'],
        'Poppins-Light': ['Poppins-Light', 'sans-serif'],
        'Poppins-Medium': ['Poppins-Medium', 'sans-serif'],
        'Poppins-Regular': ['Poppins-Regular', 'sans-serif'],
        'Poppins-Thin': ['Poppins-Thin', 'sans-serif'],
      }


    },
  },
  plugins: [],
}
