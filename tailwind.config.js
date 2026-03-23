export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        coal:   '#1A1208',
        ash:    '#252018',
        smoke:  '#3D3328',
        ember:  '#E8510A',
        amber:  '#D4872C',
        cream:  '#F5F0E8',
        sand:   '#C9B99A',
        bark:   '#6B5A42',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['"Jost"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
