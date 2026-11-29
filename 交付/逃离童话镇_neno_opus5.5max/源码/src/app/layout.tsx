import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: '逃离童话镇 · 立体童话书 3D MV · 片段精做',
  description: '《小红帽迷失》《去他的，乖巧只会饲养恶狼》两个片段：按歌词逐词分镜、卡点精修、字幕防遮挡、修复穿模。',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
