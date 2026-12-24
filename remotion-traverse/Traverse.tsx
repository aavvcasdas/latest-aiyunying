import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  staticFile,
} from 'remotion';
import data from './data.json';
import '@fontsource/noto-sans-sc/400.css';
import '@fontsource/noto-sans-sc/700.css';

const FPS = data.fps as number;
const TOTAL = data.totalFrames as number;

type Seg = {
  char: string;
  charCn: string;
  label: string;
  fps: number;
  loop: boolean;
  frames: string[];
  fxFrames: string[] | null;
  strip: string;
  cellW: number;
  cellH: number;
  stripW: number;
  fxStrip: string | null;
  fxCellW: number;
  fxCellH: number;
  fxStripW: number;
  durFrames: number;
};

const SegmentView: React.FC<{ seg: Seg; index: number; startFrame: number }> = ({
  seg,
  index,
  startFrame,
}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const n = seg.frames.length;
  const idx = seg.loop
    ? Math.floor(t * seg.fps) % n
    : Math.min(Math.floor(t * seg.fps), n - 1);
  const progress = (startFrame + frame) / TOTAL;
  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse at 50% 38%, #232733 0%, #101218 55%, #07080b 100%)',
        fontFamily: "'Noto Sans SC', sans-serif",
        color: '#f2f3f5',
      }}
    >
      {/* 顶部标题 */}
      <div style={{ position: 'absolute', top: 54, left: 70 }}>
        <div style={{ fontSize: 52, fontWeight: 700, letterSpacing: 2 }}>
          {seg.charCn}
          <span style={{ fontSize: 30, fontWeight: 400, opacity: 0.65, marginLeft: 18 }}>
            {seg.char}
          </span>
        </div>
        <div style={{ fontSize: 32, opacity: 0.88, marginTop: 10 }}>{seg.label}</div>
      </div>
      <div style={{ position: 'absolute', top: 62, right: 70, fontSize: 26, opacity: 0.6 }}>
        {index + 1} / {(data.segments as Seg[]).length}
      </div>

      {/* 地面影子 */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 150,
          width: 460,
          height: 46,
          transform: 'translateX(-50%)',
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 70%)',
          borderRadius: '50%',
        }}
      />

      {/* 角色帧：条带图只做 transform 平移，不重绘背景，避免闪烁 */}
      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingBottom: 168,
        }}
      >
        <div style={{ width: seg.cellW, height: seg.cellH, position: 'relative' }}>
          <div
            style={{
              width: seg.cellW,
              height: seg.cellH,
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <img
              src={staticFile(seg.strip)}
              draggable={false}
              alt=""
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: seg.stripW,
                height: seg.cellH,
                transform: `translateX(${-idx * seg.cellW}px)`,
                imageRendering: 'pixelated',
                willChange: 'transform',
              }}
            />
          </div>
          {seg.fxStrip ? (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '4%',
                transform: 'translateX(-50%)',
                width: seg.fxCellW,
                height: seg.fxCellH,
                overflow: 'hidden',
                opacity: 0.95,
              }}
            >
              <img
                src={staticFile(seg.fxStrip)}
                draggable={false}
                alt=""
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: seg.fxStripW,
                  height: seg.fxCellH,
                  transform: `translateX(${-((Math.floor(t * seg.fps) % (seg.fxFrames?.length || 1)) * seg.fxCellW)}px)`,
                  imageRendering: 'pixelated',
                  willChange: 'transform',
                }}
              />
            </div>
          ) : null}
        </div>
      </AbsoluteFill>

      {/* 总进度条 */}
      <div
        style={{
          position: 'absolute',
          left: 70,
          right: 70,
          bottom: 44,
          height: 6,
          borderRadius: 3,
          background: 'rgba(255,255,255,0.16)',
        }}
      >
        <div
          style={{
            width: `${Math.round(progress * 10000) / 100}%`,
            height: '100%',
            borderRadius: 3,
            background: '#f2a33c',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Traverse: React.FC = () => {
  const segs = data.segments as Seg[];
  let start = 0;
  return (
    <AbsoluteFill>
      {segs.map((seg, i) => {
        const from = start;
        start += seg.durFrames;
        return (
          <Sequence key={i} from={from} durationInFrames={seg.durFrames}>
            <SegmentView seg={seg} index={i} startFrame={from} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
