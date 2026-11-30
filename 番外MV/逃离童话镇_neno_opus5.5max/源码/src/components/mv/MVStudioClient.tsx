'use client';

import dynamic from 'next/dynamic';

/** three.js / WebAudio 只在浏览器里跑：关掉 SSR，避免服务端触碰 window / document */
const MVStudio = dynamic(() => import('./MVStudio'), {
  ssr: false,
  loading: () => <div className="studio-loading">布景搭建中…</div>,
});

export default function MVStudioClient() {
  return <MVStudio />;
}
