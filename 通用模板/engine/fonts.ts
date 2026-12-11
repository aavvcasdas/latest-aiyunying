// 字体：本地打包 ZCOOL KuaiLe 与 ZCOOL XiaoWei；均为 SIL OFL 1.1，见 assets/fonts/ 下许可。
// 在合成里用 FontFace 显式加载并等它就绪——预览台、任何人的机器、无头渲染出的字形都是同一套，
// 不依赖系统有没有装中文字体。镜头里用 Canvas 画字时也用这个 FONT 常量。
//
// 对应旧引擎补丁里字体那一项（找不到中文字体就拒绝开渲；字体加载失败必须让渲染失败，不许静默放行）：
//   · 字体文件随仓库走，不在 .gitignore 里，全新克隆也有；
//   · 加载失败直接抛错（Film.tsx 收到后 cancelRender），错误里写明是字体、是哪个文件；
//   · 这套字体只有 GB2312 的 6763 个汉字加常用标点。它没有的字（生僻字、→ ★ ♪ ① 这类符号、日文假名……）
//     会落到系统字体上：无头渲染环境里画成豆腐块，换台机器又是另一种字形。所以开渲前逐字核对（glyphs.ts）。
import fontUrl from './assets/fonts/ZCOOLKuaiLe-Regular.ttf';
import serifUrl from './assets/fonts/ZCOOLXiaoWei-Regular.ttf';
import { fontCoverage, type FontCoverage } from './glyphs';

export const FONT_FAMILY = 'ZCOOL KuaiLe';
/** 字体文件名（报错和报告里用） */
export const FONT_FILE = 'ZCOOLKuaiLe-Regular.ttf';
/** 字幕 / 字卡的字体栈：首选模板自带字体，其余只是兜底 */
export const FONT = `"${FONT_FAMILY}","PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC","Source Han Sans SC",sans-serif`;

/** CSS 的 url()：一律加引号并转义。不加引号时，路径里只要有空格、括号、引号（仓库放在「My Projects (new)」这种目录下）就解析失败 */
export const cssUrl = (u: string) => `url("${u.replace(/["\\\n]/g, (c) => (c === '\n' ? '\\a ' : `\\${c}`))}")`;

export type FontId = 'playful' | 'serif';
export const FONT_CATALOG = {
  playful: { family: FONT_FAMILY, file: FONT_FILE, url: fontUrl },
  serif: { family: 'ZCOOL XiaoWei', file: 'ZCOOLXiaoWei-Regular.ttf', url: serifUrl },
} as const;
export const fontCss = (id: FontId = 'playful') => `"${FONT_CATALOG[id].family}"`;
const pending = new Map<FontId, Promise<void>>();
export function loadFonts(id: FontId = 'playful'): Promise<void> {
  if (!pending.has(id)) {
    pending.set(id, (async () => {
      const { family, file, url } = FONT_CATALOG[id];
      const face = new FontFace(family, `${cssUrl(url)} format('truetype')`, { weight: '400', style: 'normal' });
      try { await face.load(); }
      catch (e) {
        // 浏览器给的原因通常只有一句「A network error occurred」，看不出是字体：这里说清楚
        throw new Error(`字体加载失败：${file}（${e instanceof Error ? e.message : String(e)}）——文件损坏、不是字体，或没有取到。没有它，无头渲染环境里所有文字都是豆腐块，所以不带着它出片`);
      }
      document.fonts.add(face);
      await document.fonts.ready;
      if (!document.fonts.check(`58px "${family}"`, '童话镇')) throw new Error(`字体 ${family} 加载后仍不可用（${file}）`);
    })());
  }
  return pending.get(id)!;
}

/** 把字体文件读回来，看它到底有哪些字（开渲前的文字预检用）。取不到、不是字体，都抛错 */
export async function loadFontCoverage(id: FontId = 'playful'): Promise<FontCoverage> {
  const { file, url } = FONT_CATALOG[id];
  const res = await fetch(url);
  if (!res.ok) throw new Error(`字体文件取不到：${file}（HTTP ${res.status}）`);
  try { return fontCoverage(await res.arrayBuffer()); }
  catch (e) { throw new Error(`字体文件 ${file} 读不出来：${e instanceof Error ? e.message : String(e)}`); }
}
