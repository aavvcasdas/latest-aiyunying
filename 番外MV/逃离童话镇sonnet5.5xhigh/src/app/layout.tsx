import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "逃离童话镇 · 精修片段 · 立体童话书 3D MV",
  description: "小红帽迷失 / 去他的，乖巧只会饲养恶狼 —— 逐词卡点的 3D MV 精修片段。",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
