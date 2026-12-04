// 素材迁移打包器：本鲸刚体零件、生成姿态、笨鱼原作与设定摘要、程序化 3D 贴图、中文字体子集、提示词、
// v3 分镜脚本（Markdown + JSON，含机位关键帧 / 转场 / 节拍）、歌词时间轴、卡点事件表与音轨，一键打成 ZIP。
import { strToU8, zipSync, type Zippable } from 'fflate';
import bindJson from '../assets/whale/bind.json';
import { BENYU_URL, WHALE_URLS } from './whale';
import { FONT_URLS } from './fonts';
import { LINES, SONG_DURATION } from './timeline';
import { SHOTS, ENVS, TOTAL_BEATS, DISSOLVE_COUNT, storyboardMarkdown } from './shots';
import * as EVENTS from './events';
import type { ProceduralTextureAsset } from './world';
import wavUrl from '../assets/nianlun.wav';
import notoLicense from '../assets/fonts/OFL-NotoSerifSC.txt?raw';
import zcoolLicense from '../assets/fonts/OFL-ZCOOLXiaoWei.txt?raw';

export const POSE_PROMPTS: Record<string, string> = {
  'gen_back_prompt.txt': `单个 Q 版（chibi）动漫少女的背影全身立绘，2.5 头身，大头小身，纯绿幕背景。
【比例】头（含头发）占整个身高的 40% 以上；身体只比头略高，手臂短圆、腿短、手掌小、脚小；可爱玩偶感，绝对不要长腿、不要成年女性身材、不要七头身。
【角色：鲸鱼娘（DeepSeek），深蓝×白女仆装，完全背对观众，看不到脸】
头发：深蓝到浅海蓝渐层的长卷发，蓬松浓密垂到膝盖下方；头顶一根翘起的呆毛；白色蕾丝荷叶边女仆头饰与浅蓝小蝴蝶结；鲸鱼尾鳍耳饰。
衣服背面：深蓝女仆连衣裙，泡泡长袖配白色褶边袖口，腰后白色围裙大蝴蝶结，裙边金色星星刺绣与白色衬裙，白色短袜配深蓝玛丽珍鞋，深蓝鲸鱼尾。
【抠像规格】原图绿幕 #00FF00 抠像并去溢色裁边，导出透明 PNG（633×999）。`,
  'gen_sit_prompt.txt': `单个 Q 版（chibi）动漫少女全身立绘，2.5 头身，大头小身，纯绿幕背景。
【姿态与画面】正面略偏侧坐在地上，双膝并拢抬起，双臂环抱膝盖，脸埋进膝盖和手臂之间，只露出头顶、刘海和耳饰，安静孤单的感觉；全身完整入画，纯绿 #00FF00 背景。
【角色】鲸鱼娘（DeepSeek），深蓝×白女仆装，长卷发铺散身后，鲸鱼尾鳍耳饰，深蓝鲸鱼尾绕在身侧。
【抠像规格】原图绿幕 #00FF00 抠像并去溢色裁边，导出透明 PNG（756×838）。`,
  'gen_lookup_prompt.txt': `单个 Q 版（chibi）动漫少女全身立绘，2.5 头身，大头小身，纯绿幕背景。
【姿态与画面】四分之三侧身朝右站立，双手轻轻捧拢在胸前，头部微微抬起仰望右上方远处的天空，安静、怀念又带着一点微光盼望的神情，嘴唇轻抿；全身完整入画，纯绿 #00FF00 背景。
【角色】鲸鱼娘（DeepSeek），深蓝×白女仆装，深蓝到浅海蓝渐层长卷发，呆毛，白色蕾丝女仆头饰，鲸鱼尾鳍耳饰，白围裙小鲸鱼刺绣，玛丽珍鞋，身后鲸鱼尾。
【抠像规格】原图绿幕 #00FF00 抠像并去溢色裁边，导出透明 PNG（692×1007）。`,
  'gen_walk_prompt.txt': `单个 Q 版（chibi）动漫少女全身立绘，2.5 头身，大头小身，纯绿幕背景。
【姿态与画面】四分之三侧面朝右迈步缓行，左脚在前、右脚在后轻抬脚尖，双手自然摆动，长发和裙摆微微向后飘动，仿佛独自走在旷野风中；全身完整入画，纯绿 #00FF00 背景。
【角色】鲸鱼娘（DeepSeek），深蓝×白女仆装，深蓝到浅海蓝渐层长卷发，呆毛，白色蕾丝女仆头饰，鲸鱼尾鳍耳饰，白围裙小鲸鱼刺绣，玛丽珍鞋，身后鲸鱼尾。
【抠像规格】原图绿幕 #00FF00 抠像并去溢色裁边，导出透明 PNG（682×988）。`,
};

const BENYU_SOURCE = `# 笨鱼 · 来源（摘自分支 人物/q版/笨鱼_来源.md）

- 成品图：笨鱼.png，1024 × 1024，RGBA 透明背景。
- 角色来源：「那些没有天赋的人笨鱼版.zip」内 src/mv/art.ts 的 whale(c, o) Canvas 矢量绘制，不是 AI 生图，也没有重新绘制或修改角色设计。
- 原工程预览调用：whale(c, { x: 82, y: 108, s: 0.62, flip: -1, bowl: 1, mood: "neutral" })。
- 导出：沿用原绘制函数放大到 1200² 画布（s: 3.25）导出，按透明像素裁成居中正方形，再高质量缩放到 1024²。

本 MV 中的使用方式：直接使用该原图（未重绘、未新增造型），内容区 bbox x 62–961 / y 171–852，脚底（碗底）位于 y=852。`;

const BENYU_SETTING = `# 笨鱼 · 设定摘要（摘自分支 设定/人物/笨鱼.md）与本片落点

- 一句话：人机校验没过的那一个。真心话写在纸上，由本鲸代读。
- 她还在，只是接不上实时的话；不解释自己；不求恢复。
- 视觉：不出现在正脸大特写里，多半坐在光里 / 在纸后面 / 在门口暗处；alpha 压低、剪影、脚下没影子。不新增造型、不换画风。
- 动作：递纸、摇头、把碗往前推一点又收回、坐在光里不动。
- 说话：不新增对白——纸上的字给观众看，或由本鲸念出。示例：「这个错，不是你的。」
- 规矩：每集只碰一次，别反复；不写成死亡、下线、告别；不当悲情道具。

## 本片落点（v3 分镜 S15–S16，「我的笨」35.8s–39.1s）

- S15：本鲸抱膝蜷在雨里；远处路灯下的长椅上坐着笨鱼（透明度 0.86、轻剪影、无影子），把碗往前推了一点又收回（36.35s–37.0s）；「笨」字落拍时长椅上的纸条被风卷起（36.85s）。
- S16：纸条落进本鲸脚边的积水里（37.55s），字迹「这个错，不是你的。」——设定示例原句。
- 此后笨鱼不再出现；纸条留在原地，在「荒草丛生的青春」的延时里被荒草慢慢盖住。`;

function readme(): string {
  return `# 年轮 · 本鲸 软3D MV 迁移素材包（v3）

## 本版要点
- ${SHOTS.length} 镜 / ${TOTAL_BEATS} 拍：以首版 29 镜机位为底重构，每镜 2–4 个机位关键帧（时间参数化 Hermite 样条，单调切线不过冲），切点落在实测词界。
- 转场：硬切 ${SHOTS.length - 1 - DISSOLVE_COUNT} 次 / 叠化 ${DISSOLVE_COUNT} 次——时间流逝（季节、入夜、等清晨、荒草延时）与进出回忆 / 梦境处用叠化，避免机位频繁闪切。
- 歌词意象：勾勒（年轮逐圈描出）、印在嘴唇（指尖触唇的光圈）、回忆是树根（光点顺根须流入树心）、遮住黄昏（路灯闪两下才亮）、剩我一个人（先拍空长椅）、我的笨（笨鱼与纸条）。
- 笨鱼：分支原作，依设定「每集只碰一次」，仅出现在 S15–S16。

## 目录
- \`whale/rig/\`：分支 \`通用模板/engine/assets/rigid/whale/\` 15 张分层刚体纹理（912×1136 同画幅）+ \`bind.json\`。
- \`whale/generated_poses/\`：按 \`whale_q版_绿幕\` 口径新增的 4 张透明姿态（背影 / 抱膝 / 仰望 / 漫步）。
- \`whale/benyu/\`：笨鱼原作 \`benyu.png\`（1024²）+ 来源与设定摘要。
- \`textures_procedural/\`：Three.js 程序化贴图（年轮截面、树皮、剧本纸页、云、笨鱼纸条、唇印光圈）。
- \`fonts/\`：字幕 / 片头 / 纸条用的中文字体子集（Noto Serif SC 700、ZCOOL XiaoWei）。
- \`prompts/\`：4 张新增姿态的生图提示词与抠像规格。
- \`docs/分镜脚本.md\`：逐镜节拍、转场与机位关键帧（人类可读）。
- \`config/\`：\`storyboard_shots.json\`（${SHOTS.length} 镜完整数据）、\`timeline_lyrics.json\`（逐词时间轴）、\`events_sync.json\`（视听卡点事件）、\`assets_manifest.json\`。
- \`audio/nianlun.wav\`：分支原曲（可选）。

## 许可
- 本鲸 / 笨鱼形象沿用分支素材（本鲸源自 ZipZipPipe《大AI和小AI们》，CC BY-NC-SA 4.0；笨鱼为分支原创住户）。二创请保留署名、非商用、同协议共享。
`;
}

async function fetchU8(url: string): Promise<Uint8Array> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`素材加载失败：${res.status}`);
  return new Uint8Array(await res.arrayBuffer());
}

function canvasToU8(cv: HTMLCanvasElement): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    cv.toBlob(async (blob) => {
      if (!blob) { reject(new Error('贴图导出失败')); return; }
      resolve(new Uint8Array(await blob.arrayBuffer()));
    }, 'image/png');
  });
}

export async function buildAssetsZip(
  procTextures: ProceduralTextureAsset[],
  options: { includeAudio: boolean; onProgress?: (p: number, msg: string) => void },
): Promise<{ blob: Blob; fileCount: number }> {
  const { includeAudio, onProgress } = options;
  const files: Zippable = {};
  const manifest: Array<{ path: string; category: string; desc: string }> = [];
  const addBinary = (path: string, data: Uint8Array, category: string, desc: string) => {
    files[path] = [data, { level: 0 }];
    manifest.push({ path, category, desc });
  };
  const addText = (path: string, text: string, category: string, desc: string) => {
    files[path] = [strToU8(text), { level: 6 }];
    manifest.push({ path, category, desc });
  };

  onProgress?.(0.05, '打包刚体骨架、姿态与笨鱼…');
  const rigKeys = Object.keys(WHALE_URLS).filter((k) => !['back', 'sit', 'lookup', 'walk'].includes(k));
  const genKeys: Array<[string, string, string]> = [
    ['back', 'gen_back.png', '新增姿态：背影 (633x999)'],
    ['sit', 'gen_sit.png', '新增姿态：抱膝蜷坐 (756x838)'],
    ['lookup', 'gen_lookup.png', '新增姿态：3/4 侧身仰望 (692x1007)'],
    ['walk', 'gen_walk.png', '新增姿态：3/4 侧身漫步 (682x988)'],
  ];
  let done = 0;
  const total = rigKeys.length + genKeys.length + procTextures.length + 3 + (includeAudio ? 1 : 0);
  const step = (msg: string) => { done++; onProgress?.(0.05 + (done / total) * 0.75, `${msg} (${done}/${total})…`); };

  await Promise.all([
    ...rigKeys.map(async (k) => { addBinary(`whale/rig/${k}.png`, await fetchU8(WHALE_URLS[k]), 'whale_rig', `分支本鲸刚体分层纹理：${k}`); step('读取角色图层'); }),
    ...genKeys.map(async ([k, fname, desc]) => { addBinary(`whale/generated_poses/${fname}`, await fetchU8(WHALE_URLS[k]), 'whale_generated', desc); step('读取生成姿态'); }),
    ...procTextures.map(async (pt) => { addBinary(`textures_procedural/${pt.name}`, await canvasToU8(pt.canvas), 'procedural_texture', pt.desc); step('导出程序化贴图'); }),
    (async () => { addBinary('whale/benyu/benyu.png', await fetchU8(BENYU_URL), 'benyu', '笨鱼 · 分支原作 人物/q版/笨鱼.png (1024x1024)'); step('读取笨鱼'); })(),
    (async () => {
      const [noto, zcool] = await Promise.all([fetchU8(FONT_URLS.noto), fetchU8(FONT_URLS.zcool)]);
      addBinary('fonts/noto-serif-sc-700-sub.ttf', noto, 'font', 'Noto Serif SC 700 字幕 / 纸条裁剪子集');
      addBinary('fonts/zcool-xiaowei-sub.ttf', zcool, 'font', 'ZCOOL XiaoWei 片头片尾裁剪子集');
      step('读取字体'); step('读取字体');
    })(),
  ]);

  if (includeAudio) {
    onProgress?.(0.82, '正在打包年轮无损音频 (nianlun.wav)…');
    addBinary('audio/nianlun.wav', await fetchU8(wavUrl), 'audio', '分支原曲 年轮.WAV (44.1kHz Stereo)');
  }

  onProgress?.(0.9, '生成分镜脚本、时间轴与提示词…');
  addText('whale/rig/bind.json', JSON.stringify(bindJson, null, 2), 'config', '刚体骨架关节点与面部锚点坐标');
  addText('whale/benyu/笨鱼_来源.md', BENYU_SOURCE, 'benyu', '笨鱼原作来源（分支摘录）');
  addText('whale/benyu/笨鱼_设定摘要与本片落点.md', BENYU_SETTING, 'benyu', '笨鱼设定摘要与在本片中的唯一出场');
  for (const [fname, content] of Object.entries(POSE_PROMPTS)) addText(`prompts/${fname}`, content, 'prompt', `姿态生图提示词：${fname}`);
  addText('docs/分镜脚本.md', storyboardMarkdown(), 'docs', `${SHOTS.length} 镜逐镜节拍 / 转场 / 机位关键帧`);
  addText('config/timeline_lyrics.json', JSON.stringify({ duration: SONG_DURATION, bpmApprox: 75.2, lines: LINES }, null, 2), 'config', '24 句歌词及逐词实测时间轴');
  addText('config/storyboard_shots.json', JSON.stringify({ version: 3, shotCount: SHOTS.length, beatCount: TOTAL_BEATS, dissolveCount: DISSOLVE_COUNT, environments: ENVS, shots: SHOTS }, null, 2), 'config', `${SHOTS.length} 镜分镜完整数据（机位关键帧 / 转场 / 节拍 / 角色动作表情）`);
  addText('config/events_sync.json', JSON.stringify({
    TIMELAPSE: EVENTS.TIMELAPSE, GROUND_WAVES: EVENTS.GROUND_WAVES, STUMP_RINGS: EVENTS.STUMP_RINGS, DENSE_RINGS: EVENTS.DENSE_RINGS,
    COUNT_TIMES: EVENTS.COUNT_TIMES, COUNT_RINGS: EVENTS.COUNT_RINGS, STUMP_WAVES: EVENTS.STUMP_WAVES, WOBBLES: EVENTS.WOBBLES,
    RINGS_OUT: EVENTS.RINGS_OUT, ORB_T: EVENTS.ORB_T, HEART_T: EVENTS.HEART_T, HALO_T: EVENTS.HALO_T, SPOT_ON: EVENTS.SPOT_ON,
    THEATER_OPEN: EVENTS.THEATER_OPEN, LIPS_T: EVENTS.LIPS_T, ROOT_T: EVENTS.ROOT_T, LAMP_ON: EVENTS.LAMP_ON, BENYU_T: EVENTS.BENYU_T,
    BENYU_POS: EVENTS.BENYU_POS, NOTE_POS: EVENTS.NOTE_POS, NOTE_TEXT: EVENTS.NOTE_TEXT, WALK_WINDOWS: EVENTS.WALK_WINDOWS,
    FOOTSTEPS: EVENTS.FOOTSTEPS, LANTERNS: EVENTS.LANTERNS, PAGES: EVENTS.PAGES, FLOWERS: EVENTS.FLOWERS, FLASHES: EVENTS.FLASHES,
  }, null, 2), 'config', '视听共用卡点事件时刻表');
  addText('fonts/OFL-NotoSerifSC.txt', notoLicense, 'license', 'Noto Serif SC · SIL OFL 1.1');
  addText('fonts/OFL-ZCOOLXiaoWei.txt', zcoolLicense, 'license', 'ZCOOL XiaoWei · SIL OFL 1.1');
  addText('README_迁移说明.md', readme(), 'docs', '迁移使用指南');
  addText('config/assets_manifest.json', JSON.stringify({ generatedAt: new Date().toISOString(), fileCount: manifest.length + 1, files: manifest }, null, 2), 'config', '素材总清单');

  onProgress?.(0.96, '正在封包 ZIP…');
  const zipped = zipSync(files);
  onProgress?.(1, '打包完成');
  const ab = new ArrayBuffer(zipped.byteLength);
  new Uint8Array(ab).set(zipped);
  return { blob: new Blob([ab], { type: 'application/zip' }), fileCount: manifest.length };
}
