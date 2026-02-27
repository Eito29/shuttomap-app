import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        'green-gradation': 'radial-gradient(at 100% 124%, #2a8794, #014f5a)',
      },
      colors: {
        // Shuttoのブランド・テキストカラー
        shutto: {
          base: "#014F5A",    // アイコンやブランド色
          dark: "#4A5568",    // メインの文字色
          gray: "#70757A",    // 補足の文字色（pタグなど）
          light: "#F8FAFC",   // FAQなどの薄い背景
          accent: "#F4F4F4",  // セクション背景のグレー
        },
        // アイコン背景など
        status: {
          red: {
            bg: "#FEE2E2",
            text: "#EF4444",
          },
          blue: {
            bg: "#EFF6FF",
            text: "#3B82F6",
          },
          orange: {
            bg: "#FEECE2",
            text: "#FF4C00",
          },
          purple: {
            bg: "#FAF5FF",
            text: "#9333EA",
          },
        },
      },
    },
  },
  plugins: [],
};
export default config;
