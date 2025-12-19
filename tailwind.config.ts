import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FDF5F7',
          100: '#FCE8ED',
          200: '#F9D4DD',
          300: '#F4B3C4',
          400: '#ED8AA4',
          500: '#E06387',
          600: '#D04672',
          700: '#B33359',
          800: '#952D4D',
          900: '#7D2945',
        },
        secondary: {
          50: '#F6F8F4',
          100: '#EAEFE3',
          200: '#D6E0C9',
          300: '#B8CAA4',
          400: '#98B07E',
          500: '#7A955F',
          600: '#5F7649',
          700: '#4B5D3A',
          800: '#3E4B31',
          900: '#35402B',
        },
        accent: {
          50: '#FEF9EE',
          100: '#FDF0D2',
          200: '#FADEA0',
          300: '#F7C76D',
          400: '#F4AD43',
          500: '#F08A1E',
          600: '#E16B14',
          700: '#BB4D13',
          800: '#963C17',
          900: '#7A3316',
        },
      },
    },
  },
  plugins: [],
};

export default config;
