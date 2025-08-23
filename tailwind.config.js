/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/index.html"],
  theme: {
    extend: {
      screens:{
        'xs':'425px',
        'xxs':'370px',
        'xxxs':'320px',
        'xxxxs':'200px',
        'ssm':'730px',
        'm':'700px' 
      }
    },
  },
  plugins: [],
}

