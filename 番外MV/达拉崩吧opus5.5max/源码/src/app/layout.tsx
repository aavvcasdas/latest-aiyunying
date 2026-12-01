import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "《达拉崩吧》软3D 童话剧场版 MV",
  description: "AI娘图鉴全员出演的软 3D 玩具王国 MV：three.js 程序化布景 + 图集纸片人，帧 = f(t)。",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="bg-[#0b0d1a] text-slate-100 antialiased">{children}</body>
    </html>
  );
}
