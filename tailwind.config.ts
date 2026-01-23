import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    // "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    // "./src/app/_components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // メインのブランドカラー
        primary: {
          DEFAULT: '#014F5A',
        },
        action: {
          login: '#F5BC00',
          sign: '#E8701A',
          link: '#1A73E8',
        },
        neutral: {
          900: '#4A5568',
          500: '#70757A',
          400: '#94A3B8',
          100: '#F4F4F4',
        },
        // アイコン
        decoration: {
          purple: {
            DEFAULT: '#9333EA', // icon-Purple
            light: '#FAF5FF',   // icon-Purple-light
          },
          yellow: {
            DEFAULT: '#CA8A04', // icon-yellow
            light: '#FEFCE8',   // icon-yellow-light
          },
          blue: {
            DEFAULT: '#3B82F6', // icon-blue
            light: '#EFF6FF',   // icon-blue-light
          },
          red: {
            DEFAULT: '#EF4444', // icon-red
            light: '#FEE2E2',   // icon-red-light
          },
        },
      },
    },
  },
  plugins: [],
};
export default config;
