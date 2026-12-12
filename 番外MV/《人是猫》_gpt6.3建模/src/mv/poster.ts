import { coverInk, latin, zh, type Ctx } from './graphics';

type CoverPose = { x: number; y: number; size: number; rotation: number };

export const fontsReady = () =>
  Promise.all([document.fonts.load(`900 72px ${zh}`), document.fonts.load(`900 72px ${latin}`)]);

export function coverLayout(ratio: number, time: number) {
  const vertical = ratio < 1.06;
  const w = vertical ? 1000 : Math.max(1600, ratio * 900);
  const h = w / ratio;
  const size = vertical ? Math.min(h / 1620, 1.14) : Math.min(0.958, h / 949);
  const titleX = vertical ? w / 2 : w / 2 - 375;
  const titleY = vertical ? h * 0.242 : h * 0.453;
  const whale: CoverPose = {
    x: vertical ? w * 0.53 : w / 2 + 404 + Math.min(33, (h - 900) * 0.14),
    y: h * (vertical ? 0.696 : 0.465) + 3.8 * Math.cos(time * 1.9),
    size: vertical ? Math.min(h * 0.00173, 3.43) : Math.min(2.81, h * 0.002625),
    rotation: 0.016 * Math.sin(time * 1.66),
  };
  const fish: CoverPose = {
    x: titleX - 42 * size,
    y: titleY - (213 + 9 * Math.sin(time * 2)) * size,
    size: 0.94 * size,
    rotation: 0.17 + 0.057 * Math.cos(time * 1.9),
  };
  return { w, h, size, titleX, titleY, vertical, whale, fish };
}

async function loadActor(name: string) {
  const image = new Image();
  image.src = `/cast/${name}.webp`;
  await image.decode();
  return image;
}

function actor(c: Ctx, source: HTMLImageElement, pose: CoverPose, cx: number, cy: number) {
  c.save();
  c.translate(pose.x, pose.y);
  c.rotate(-pose.rotation);
  c.scale(pose.size, pose.size);
  c.drawImage(source, -cx, -cy, source.width / 4, source.height / 4);
  c.restore();
}

// These are two transparent poses rendered from the actual Three.js rigs.
// Lettering, decorative marks and the field are drawn at viewport size.
export async function loadPoster(canvas: HTMLCanvasElement) {
  const [whale, fish] = await Promise.all([loadActor('whale'), loadActor('fish'), fontsReady()]);
  const c = canvas.getContext('2d', { alpha: false })!;
  return (t: number) => {
    const layout = coverLayout(canvas.width / canvas.height, t);
    const { w, h, size, titleX, titleY, vertical } = layout;
    c.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    coverInk(c, w, h, t, titleX, titleY, size, vertical);
    actor(c, whale, layout.whale, 161, 157);
    actor(c, fish, layout.fish, 170, 110);
  };
}
