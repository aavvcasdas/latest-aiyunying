import type { CSSProperties } from 'react';
export interface SubtitleLayout {
  anchor?: 'bottom' | 'top' | 'center';
  align?: 'left' | 'center' | 'right';
  /** 1080p reference pixels; scaled by output height. */
  inset?: number; maxWidth?: number; fontScale?: number;
  treatment?: 'panel' | 'plain'; hidden?: boolean;
}
/** Same geometry for lyric and dialog; no CSS animation or system-font fallback. */
export function subtitleStyle(o: SubtitleLayout = {}, scale = 1): CSSProperties {
  if ((o.anchor && !['top','center','bottom'].includes(o.anchor)) || (o.align && !['left','center','right'].includes(o.align)) || (o.treatment && !['panel','plain'].includes(o.treatment))) throw new Error('[subtitle] invalid placement');
  if (![scale, o.inset ?? 44, o.maxWidth ?? 1660, o.fontScale ?? 1].every(Number.isFinite) || scale <= 0 || (o.inset ?? 44) < 0 || (o.maxWidth ?? 1660) <= 0 || (o.fontScale ?? 1) <= 0) throw new Error('[subtitle] invalid layout');
  return { alignItems: ({left:'flex-start',center:'center',right:'flex-end'} as const)[o.align ?? 'center'], justifyContent: ({top:'flex-start',center:'center',bottom:'flex-end'} as const)[o.anchor ?? 'bottom'], padding: (o.inset ?? 44) * scale, pointerEvents: 'none', display: o.hidden ? 'none' : 'flex' };
}
