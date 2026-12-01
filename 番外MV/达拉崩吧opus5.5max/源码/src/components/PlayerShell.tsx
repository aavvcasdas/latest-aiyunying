"use client";

import dynamic from "next/dynamic";

const MvPlayer = dynamic(() => import("@/components/MvPlayer"), {
  ssr: false,
  loading: () => (
    <div className="grid min-h-screen place-items-center bg-[#0b0d1a] text-slate-300">
      <div className="animate-pulse text-xl">正在装载播放器…</div>
    </div>
  ),
});

export default function PlayerShell() {
  return <MvPlayer />;
}
