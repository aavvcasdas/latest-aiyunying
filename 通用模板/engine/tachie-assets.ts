// 立绘图片地址的注册表：只有浏览器打包时才会碰到这些 .png。
// 作品里 `import '@tpl/tachie-assets';` 一次就够，之后 k.tachie(id) 才找得到图。
import { setTachieUrls } from './tachie';
import whalePng from '../../人物/立绘/art/tachie/whale.png';
import gptPng from '../../人物/立绘/art/tachie/gpt.png';
import claudePng from '../../人物/立绘/art/tachie/claude.png';
import geminiPng from '../../人物/立绘/art/tachie/gemini.png';
import doubaoPng from '../../人物/立绘/art/tachie/doubao.png';

setTachieUrls({ whale: whalePng, gpt: gptPng, claude: claudePng, gemini: geminiPng, doubao: doubaoPng }); // kimi/qwen/zai 已于 2026-12-24 封存，立绘文件仍在原位未删

// 刚性骨架（whale_cutout）已随「喊眼手软」半成品清理一并移除。
// 需要时从 git 历史（37a2379 及之前）恢复 assets/rigid/whale/ 与 RigidBind 注册。
