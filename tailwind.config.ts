import type { Config } from "tailwindcss";
/** @type {import('tailwindcss').Config} */

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        buttonBorderGradient:
          "linear-gradient(86deg, rgba(204,0,255,0.25) -14.21%, rgba(247,155,62,0.25) 111.44%)",
        buttonBgGradient:
          "linear-gradient(86deg, rgba(204,0,255,1) -14.21%, rgba(247,155,62,1) 111.44%)",
        inputGradient:
          "linear-gradient(86deg, rgba(204, 0, 255, 0.18) -14.21%, rgba(247, 155, 62, 0.18) 111.44%)",
        lineGradient: "linear-gradient(86deg, #C0F -14.21%, #F79B3E 111.44%)",
        progressGradient: `linear-gradient(45deg,rgba(255, 255, 255, 0.5) 25%,transparent 25%,transparent 50%,rgba(255, 255, 255, 0.5) 50%,rgba(255, 255, 255, 0.5) 75%,transparent 75%,transparent)`,
        nftImageLoader: "linear-gradient(270deg, #21262a, #1b1f23, #21262a)",
        propertyGradient:
          "linear-gradient(86deg, rgba(204, 0, 255, 0.13) -14.21%, rgba(247, 155, 62, 0.13) 111.44%)",
        greenGradient:
          "linear-gradient(90.47deg, #011315 1.55%, #071E24 35.43%, #0A2831 64.37%, #001415 99.56%) !important",
        blackToGreen: "linear-gradient(90.41deg, #000000 0.09%, #000000 35.83%, #000000 63.63%, #001415 99.37%)",
        blackToGreenFast: "linear-gradient(90.41deg, #000000 0%, #000000 20%, #001415 99.37%)",
        popupGradient: "linear-gradient(101.49deg, rgba(255, 255, 255, 0.4) -82.07%, rgba(255, 255, 255, 0) 92.79%)",
        gradientBlue: 'linear-gradient(176.08deg, #B8E7DF 6.61%, #C9E9E6 72.99%)',
        pageGradient:  'linear-gradient(90.41deg, #000000 0.09%, #000000 35.83%, #000000 63.63%, #001415 99.37%)',
        greyGradient: 'linear-gradient(101.49deg, rgba(255, 255, 255, 0.4) -82.07%, rgba(255, 255, 255, 0) 92.79%)'
      },


      colors: {
        fontColor1: "rgba(255,255,255,0.8)",
        fontColor2: "#ffffff",
        fontColor3: "rgba(255,255,255,0.6)",
        fontColor4: "#65676B",
        fontColor5: "#C5C5C5",
        fontColor6: "rgba(197,197,197,0.36)",
        fontColor7: "#777E90",
        fontColor8: "rgba(255,255,255,0.44)",
        fontColor9: "#0F0F0F",
        fontColor10: "#3B3B3B",
        fontColor11: "#4A4C50",
        fontColor12: "#000000",
        fontColor13: "#C2C2C2",
        fontColor14: "#A6EFFE",
        fontColor15: "#000000",
        fontColor16: "#D9D9D933", 
        primaryFontColor: "#FFFFFFCC",
        borderColor1: "rgba(255,255,255,0.8)",
        borderColor2: "rgba(255,255,255,0.18)",
        borderColor3: "rgba(255,255,255,0.25)",
        borderColor4: "#ffffff",
        borderColor5: "rgba(255,255,255,0.4)",
        borderColor6: "#C0F",
        borderColor7: "rgba(255,255,255,0.16)",
        borderColor8: "#FFFFFF1A", 
        borderColor9: "#00D2C9",
        borderColor14: "#A6EFFE",
        borderColor15: "#000000",
        borderColor16:"#D9D9D933",
        bgColor1: "rgba(255,255,255,0.15)",
        bgColor2: "rgba(255,255,255,0.55)",
        bgColor3: "rgba(217,217,217,0.2)",
        bgColor4: "rgba(255,255,255,0.06)",
        bgColor5: "rgba(0, 0, 0, 0.46)",
        bgColor6: "rgba(217,217,217,0.20)",
        bgColor7: "rgb(255,255,255)",
        bgColor8: "#3D344F",
        bgColor9: "rgba(0, 0, 0, 0.70)",
        bgColor10: "#42A846",
        bgColor11: "rgba(217, 217, 217, 0.20)",
        bgColor12: "#ffffff",
        bgColor13: "#0A2831",
        bgColor14: "#A6EFFE",
        bgColor15: "#000000",
        bgColor16: "#D9D9D933"
      },
    },
  },
  plugins: [require("tailwindcss-3d")({ legacy: true }), require("tailwind-scrollbar")],
};

export default config;
