/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./views/**/*.ejs",
    "./public/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        troll: {
          brown:     "#8B6B4A",
          brownDark: "#6B4F34",
          brownLight:"#A8845F",
          moss:      "#6B7E45",
          mossDark:  "#4F5E33",
          mossLight: "#8FA660",
          cream:     "#F5ECD7",
          creamDark: "#E8D9BE",
        }
      },
      fontFamily: {
        display: ['"MedievalSharp"', 'Georgia', 'serif'],
        body:    ['Cinzel', 'Georgia', 'serif'],
      }
    }
  },
  plugins: []
}
