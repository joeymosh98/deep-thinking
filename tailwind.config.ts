import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Satoshi', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        purple: {
          900: '#38085E',
          500: '#832EC5',
          400: '#AB5DDC',
          100: '#F3D5FC',
          50: '#FCF6FE',
        },
      },
    },
  },
  plugins: [],
};
export default config;
