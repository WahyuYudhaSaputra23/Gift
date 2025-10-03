/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        softpink: {
          50:"#FFF7FA",100:"#FDEFF4",200:"#FBE4EC",300:"#F6D6E3",
          400:"#F1C3D6",500:"#EAA8C3",600:"#DD86A8",700:"#BF6C8D",
          800:"#9E5876",900:"#7F4662"
        },
        goldaccent: "#F2C98F",
        textdark: "#2B2540"
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(234,168,195,.45)"
      }
    },
  },
  plugins: [],
};
