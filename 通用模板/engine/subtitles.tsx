// 两种字幕条。都是纯函数式的 DOM 叠层：只读「当前是第几句、念到哪了」，不带任何 CSS 动画或过渡。
//   LyricBar   歌词条：整句出现，从左到右染成金色（MV 用）
//   DialogBar  对话条：头像 + 名牌 + 一屏一句，不逐字染色（Day 口播用）
import React, { useLayoutEffect, useRef } from 'react';
import { AbsoluteFill } from 'remotion';
import type { AtlasData, CharId } from './actors';
import { SPEAKER_NAME } from './project';
import { subtitleStyle, type SubtitleLayout } from './subtitle-layout';

export interface CueState { i: number; p: number; age: number }

/** 歌词条（与页面源码 MVComp 的写法逐项一致）。tone: gold=童话书金色；rain=雨天的蓝（《雨爱》用） */
export type LyricTone = 'gold' | 'rain';
export const LyricBar: React.FC<{ text: string; cue: CueState; fps: number; S: number; tone?: LyricTone; layout?: SubtitleLayout }> = ({ text, cue, fps, S, tone = 'gold', layout = {} }) => (
  <AbsoluteFill style={subtitleStyle(layout, S)}>
    <div
      style={{
        position: 'relative', display: 'grid', boxSizing: 'border-box', minWidth: 0, padding: `${12 * S}px ${40 * S}px ${14 * S}px`, background: tone === 'rain' ? 'rgba(16,32,62,.66)' : 'rgba(24,18,44,.86)',
        borderTop: `${(tone === 'rain' ? 3 : 4) * S}px solid ${tone === 'rain' ? 'rgba(170,220,255,.9)' : '#ffd166'}`, borderBottom: `${(tone === 'rain' ? 3 : 4) * S}px solid ${tone === 'rain' ? 'rgba(170,220,255,.9)' : '#ffd166'}`, borderRadius: (tone === 'rain' ? 18 : 6) * S,
        maxWidth: (layout.maxWidth ?? 1660) * S, fontSize: 58 * S * (layout.fontScale ?? 1), fontWeight: 400, letterSpacing: 5 * S, lineHeight: 1.15, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', textAlign: 'center',
        opacity: Math.min(1, cue.age * fps / 4), transform: `translateY(${(1 - Math.min(1, cue.age * fps / 5)) * 16 * S}px)`,
        ...(layout.treatment === 'plain' ? { background: 'transparent', borderColor: 'transparent', boxShadow: 'none', textShadow: '0 2px 5px #000' } : {boxShadow: `0 ${8 * S}px ${30 * S}px rgba(0,0,0,.35)`}),
      }}
    >
      <span style={{ color: '#ffffff', gridArea: '1 / 1', minWidth: 0 }}>{text}</span>
      <span style={{ gridArea: '1 / 1', minWidth: 0, color: tone === 'rain' ? '#ffdc8f' : '#ffd84a', clipPath: `inset(0 ${(1 - cue.p) * 100}% 0 0)` }}>{text}</span>
    </div>
  </AbsoluteFill>
);

/**
 * 像素头像：直接从已经解码好的图集里同步画到一块小画布上。
 * 不用 CSS background / <img> 再加载一遍——那样会回到「贴图没进等待链、头一两帧空白」的老问题。
 */
const Portrait: React.FC<{ atlas: AtlasData; cell: string; size: number }> = ({ atlas, cell, size }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const r = atlas.rects[cell];
  useLayoutEffect(() => {
    const cv = ref.current;
    if (!cv || !r) return;
    const c = cv.getContext('2d')!;
    c.imageSmoothingEnabled = false;
    c.clearRect(0, 0, cv.width, cv.height);
    c.drawImage(atlas.tex.image as CanvasImageSource, r[0], r[1], r[2], r[3], 0, 0, cv.width, cv.height);
  }, [atlas, cell, r]);
  if (!r) throw new Error(`[字幕] 图集里没有头像「${cell}」`);
  // 画布按整数倍放大像素，CSS 尺寸与画布尺寸一致，不让浏览器再缩放一次
  const k = Math.max(1, Math.round(size / r[2]));
  return <canvas ref={ref} width={r[2] * k} height={r[3] * k} style={{ width: r[2] * k, height: r[3] * k, display: 'block', imageRendering: 'pixelated' }} />;
};

/** 对话条：左边头像，右边名牌 + 台词。一屏一句，整句同时出现。 */
export const DialogBar: React.FC<{ text: string; cue: CueState; fps: number; S: number; who: CharId | null; face: string | null; atlas: AtlasData | null; layout?: SubtitleLayout }> = ({ text, cue, fps, S, who, face, atlas, layout = {} }) => {
  const a = Math.min(1, cue.age * fps / 4);
  const dy = (1 - Math.min(1, cue.age * fps / 5)) * 14 * S;
  const long = text.length > 22;
  return (
    <AbsoluteFill style={subtitleStyle(layout, S)}>
      <div
        style={{
          boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 22 * S, maxWidth: (layout.maxWidth ?? 1660) * S,
          padding: `${14 * S}px ${40 * S}px ${14 * S}px ${who && face && atlas ? 16 * S : 40 * S}px`,
          background: 'rgba(24,18,44,.88)', border: `${4 * S}px solid #ffd166`, borderRadius: 18 * S,
          ...(layout.treatment === 'plain' ? { background: 'transparent', borderColor: 'transparent', boxShadow: 'none', textShadow: '0 2px 5px #000' } : {boxShadow: `0 ${8 * S}px ${30 * S}px rgba(0,0,0,.35)`}), opacity: a, transform: `translateY(${dy}px)`,
        }}
      >
        {who && face && atlas && (
          <div style={{ flex: 'none', padding: 4 * S, background: '#2c2350', border: `${3 * S}px solid #ffd166`, borderRadius: 12 * S, overflow: 'hidden' }}>
            <Portrait atlas={atlas} cell={face} size={128 * S} />
          </div>
        )}
        <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 * S }}>
          {who && <div style={{ fontSize: 28 * S, fontWeight: 400, letterSpacing: 4 * S, lineHeight: 1.1, color: '#ffd84a' }}>{SPEAKER_NAME[who]}</div>}
          <div style={{ fontSize: (long ? 48 : 56) * S * (layout.fontScale ?? 1), fontWeight: 400, letterSpacing: 3 * S, lineHeight: 1.2, color: '#ffffff', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{text}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
