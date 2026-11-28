'use client';

import dynamic from 'next/dynamic';

const MVPlayer = dynamic(() => import('./MVPlayer'), {
  ssr: false,
  loading: () => <div style={{ position: 'fixed', inset: 0, background: '#050203', color: '#fff8', display: 'grid', placeItems: 'center', fontSize: 14, letterSpacing: '.3em' }}>布景搭建中…</div>,
});

export default function MVClient() {
  return <MVPlayer />;
}
