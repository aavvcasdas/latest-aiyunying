// 高清新人物的动作预览：直接用补丁模块 createHdCharacters().drawFrame 逐帧绘制，
// 不经任何引擎转译——看到的就是补丁图集里的原始动作。
import { createHdCharacters } from '../通用模板/engine/hd-characters/hd-characters.mjs';

const PATCH = '../通用模板/engine/hd-characters/';
const CHARS = [
  { id: 'whale', name: '本鲸' },
  { id: 'bigfish', name: '本鲸扮小克' },
  { id: 'gpt', name: '龙娘' },
  { id: 'claude', name: '小克' },
  { id: 'gemini', name: '哈吉米' },
];
const W = 360, H = 420, GROUND_Y = 392, TARGET_H = 300; // 画布背衬像素；角色站姿高约 TARGET_H（小框里 CSS 缩放）

function fail(msg) {
  const el = document.getElementById('err');
  el.style.display = 'block';
  el.textContent = '加载失败：' + msg;
}

async function main() {
  const [data, actions] = await Promise.all([
    fetch(PATCH + 'hd-characters.json').then((r) => { if (!r.ok) throw new Error('hd-characters.json ' + r.status); return r.json(); }),
    fetch(PATCH + 'actions.json').then((r) => { if (!r.ok) throw new Error('actions.json ' + r.status); return r.json(); }),
  ]);
  const img = new Image();
  img.src = PATCH + 'characters-hd.webp';
  await img.decode();
  const hd = createHdCharacters(data, img);

  const main = document.getElementById('main');
  const cards = [];
  for (const ch of CHARS) {
    const acts = actions[ch.id] || {};
    const sec = document.createElement('section');
    const h = document.createElement('h2');
    h.innerHTML = `${ch.name}<span class="en">${ch.id} · ${Object.keys(acts).length} 个动作</span>`;
    sec.appendChild(h);
    const grid = document.createElement('div');
    grid.className = 'grid';
    const unit = TARGET_H / hd.height(ch.id);
    let i = 0;
    for (const [actName, meta] of Object.entries(acts)) {
      const card = document.createElement('div');
      card.className = 'card';
      const cv = document.createElement('canvas');
      cv.width = W; cv.height = H;
      const ctx = cv.getContext('2d');
      const t = document.createElement('div'); t.className = 't';
      t.textContent = `${meta.label || actName} (${actName})`;
      const s = document.createElement('div'); s.className = 's';
      s.textContent = `${meta.fps} fps · ${meta.frames.length} 帧${meta.loop ? ' · 循环' : ''}`;
      card.append(cv, t, s);
      grid.appendChild(card);
      cards.push({ ctx, frames: meta.frames, fps: meta.fps, loop: meta.loop, phase: (i++ * 0.37) % 1, unit });
    }
    sec.appendChild(grid);
    main.appendChild(sec);
  }

  const loop = () => {
    const t = performance.now() / 1000;
    for (const c of cards) {
      const n = c.frames.length;
      const f = Math.floor((t + c.phase * 4) * c.fps);
      const idx = c.loop ? ((f % n) + n) % n : Math.min(n - 1, f);
      const ctx = c.ctx;
      ctx.clearRect(0, 0, W, H);
      // 地面软影：只做定位参照，不画进人物
      ctx.save();
      ctx.fillStyle = 'rgba(120,90,170,0.18)';
      ctx.beginPath(); ctx.ellipse(W / 2, GROUND_Y + 4, 74, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      hd.drawFrame(ctx, c.frames[idx], W / 2, GROUND_Y, c.unit);
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

main().catch((e) => { console.error(e); fail(String(e && e.message || e)); });
