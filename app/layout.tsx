import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "stillwalking — AI Synthetic Realism",
  description:
    "用 AI 建立一種「真假無法完全分辨」的視覺存在感。品牌、敘事、真實世界痕跡、AI 生成與社群文化混合後的新型態影像語言。",
  keywords: [
    "AI",
    "synthetic realism",
    "generative video",
    "stillwalking",
    "Taipei",
    "creative technologist",
  ],
  openGraph: {
    title: "stillwalking — AI Synthetic Realism",
    description: "用 AI 建立一種「真假無法完全分辨」的視覺存在感。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Noto+Sans+TC:wght@300;400;500;700&family=Noto+Serif+TC:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans atmosphere grain">{children}</body>
    </html>
  );
}
