// 用 Remotion 渲染全角色动作遍历视频（离线：浏览器用仓库内 @sparticuz/chromium，ffmpeg 用 @remotion/compositor 自带）
import {bundle} from '@remotion/bundler';
import {getCompositions, renderMedia} from '@remotion/renderer';
import chromium from '@sparticuz/chromium';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const entry = path.join(dir, 'entry.ts');
const out = path.join(dir, '..', '动作遍历_Remotion.mp4');

chromium.setGraphicsMode?.(false);
const browserExecutable = await chromium.executablePath();
console.log('browser:', browserExecutable);

const serveUrl = await bundle({
  entryPoint: entry,
  publicDir: path.join(dir, 'public'),
});
console.log('bundled:', serveUrl);

const compositions = await getCompositions(serveUrl, {browserExecutable});
const composition = compositions.find((c) => c.id === 'AllActions');
if (!composition) throw new Error('composition AllActions not found');
console.log('composition frames:', composition.durationInFrames, 'fps:', composition.fps);

let lastPct = -1;
await renderMedia({
  composition,
  serveUrl,
  codec: 'h264',
  outputLocation: out,
  browserExecutable,
  chromeMode: 'chrome-for-testing',
  concurrency: 2,
  x264Preset: 'ultrafast',
  crf: 20,
  overwrite: true,
  onProgress: ({progress}) => {
    const pct = Math.floor(progress * 100);
    if (pct !== lastPct && pct % 5 === 0) {
      lastPct = pct;
      console.log(`progress ${pct}%`);
    }
  },
});
console.log('DONE', out);
