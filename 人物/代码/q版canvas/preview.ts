// 预览页逻辑：左 = Canvas 重构，右 = Q 版参照帧（同框对照）。
// 运行：本目录 npm run build 后，用仓库根起静态服务打开 preview.html。

import { CAST, drawCharacter, type Ctx } from "./characters.ts";

const W = 440;
const H = 520;

function previewRel(repoPath: string): string {
  // 仓库根相对 → preview.html 相对（preview 在 人物/代码/q版canvas/）
  return "../../" + repoPath.replace(/^人物\//, "");
}

function fitBox(iw: number, ih: number, bw: number, bh: number): [number, number, number, number] {
  const k = Math.min(bw / iw, bh / ih);
  const w = iw * k;
  const h = ih * k;
  return [(bw - w) / 2, (bh - h) / 2, w, h];
}

function drawRef(cv: HTMLCanvasElement, entry: (typeof CAST)[number]) {
  const ctx = cv.getContext("2d")!;
  const img = new Image();
  img.onload = () => {
    ctx.clearRect(0, 0, W, H);
    if (entry.refKind === "sheet" && entry.frame) {
      const [fx, fy, fw, fh] = entry.frame;
      const [dx, dy, dw, dh] = fitBox(fw, fh, W - 24, H - 24);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, fx, fy, fw, fh, dx + 12, dy + 12, dw, dh);
    } else if (entry.image) {
      const [dx, dy, dw, dh] = fitBox(img.naturalWidth, img.naturalHeight, W - 24, H - 24);
      ctx.drawImage(img, dx + 12, dy + 12, dw, dh);
    }
  };
  img.onerror = () => {
    ctx.fillStyle = "#f87171";
    ctx.font = "14px sans-serif";
    ctx.fillText("参照图加载失败（请从仓库根起服务）", 20, 40);
  };
  img.src = previewRel(entry.sheet ?? entry.image ?? "");
}

function drawChar(cv: HTMLCanvasElement, id: string, scale: number, flip: boolean) {
  const ctx = cv.getContext("2d")!;
  ctx.clearRect(0, 0, W, H);
  const s = 1.75 * scale;
  drawCharacter(id, ctx as Ctx, { x: W / 2, y: H - 26, s, flip: flip ? -1 : 1 });
}

function download(cv: HTMLCanvasElement, name: string) {
  const a = document.createElement("a");
  a.download = `${name}.png`;
  a.href = cv.toDataURL("image/png");
  a.click();
}

export function mount() {
  const root = document.getElementById("app")!;
  const scaleInput = document.getElementById("scale") as HTMLInputElement;
  const bgInput = document.getElementById("bg") as HTMLSelectElement;
  const flipInput = document.getElementById("flip") as HTMLInputElement;

  const cards: { id: string; cv: HTMLCanvasElement }[] = [];

  for (const e of CAST) {
    const card = document.createElement("section");
    card.className = "card";
    card.innerHTML = `
      <header><strong>${e.name}</strong><span>${e.alias}</span><span class="id">${e.id}</span></header>
      <div class="pair">
        <figure><canvas width="${W}" height="${H}"></canvas><figcaption>Canvas 重构</figcaption></figure>
        <figure><canvas width="${W}" height="${H}"></canvas><figcaption>Q 版参照</figcaption></figure>
      </div>
      <footer><button type="button">导出 PNG</button></footer>`;
    const [charCv, refCv] = Array.from(card.querySelectorAll("canvas"));
    const btn = card.querySelector("button")!;
    btn.onclick = () => download(charCv, `${e.id}-canvas`);
    drawRef(refCv, e);
    cards.push({ id: e.id, cv: charCv });
    root.appendChild(card);
  }

  const redraw = () => {
    const scale = parseFloat(scaleInput.value);
    const flip = flipInput.checked;
    document.body.dataset.bg = bgInput.value;
    for (const { id, cv } of cards) drawChar(cv, id, scale, flip);
  };
  scaleInput.oninput = redraw;
  bgInput.onchange = redraw;
  flipInput.onchange = redraw;
  redraw();
}

mount();
