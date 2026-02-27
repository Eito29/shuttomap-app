import "@/styles/globals.css";

import type { Metadata } from "next";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Shuttoマップ - Googleマップと連携してよく使う場所を管理できるサービス",
  description: "Googleマップと連携してよく使う場所を管理できるサービス「Shutto（シュット）マップ」。 よく行く場所を簡単に登録・整理し、アクセスしやすくします。無料で使える便利なツールです。",
  openGraph: {
    images: ["https://bolt.new/static/og_default.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://bolt.new/static/og_default.png"],
  },
};


/**
 * The root layout component of the application.
 * It renders the HTML skeleton with the Header, main content and Footer.
 * The main content is passed as a `children` prop.
 * @param {React.ReactNode} children The main content of the page.
 * @returns {JSX.Element} The root layout element.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="flex flex-col min-h-screen bg-shutto-accent">
        <Header />

        <main className="flex-1 w-full flex flex-col items-center">
          {children}
        </main>
        
        <Footer />
      </body>
    </html>
  );
}