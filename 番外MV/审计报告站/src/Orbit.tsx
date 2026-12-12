import { useEffect, useRef } from 'react';

const W = 1280;
const H = 302;
const scale = 1.5;
let savedSky: HTMLCanvasElement | undefined;

function createSky() {
  const canvas = document.createElement('canvas');
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext('2d')!;
  const image = ctx.createImageData(canvas.width, canvas.height);
  let seed = 0x1d4b1;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const table = Float32Array.from({ length: 65536 }, () => random());
  function noise(x: number, y: number) {
    const a = Math.floor(x), b = Math.floor(y);
    const k = (a + b * 257) & 65535;
    const u = x - a, v = y - b;
    const r = u * u * (3 - 2 * u), s = v * v * (3 - 2 * v);
    return ((1 - r) * table[k] + r * table[(k + 1) & 65535]) * (1 - s)
      + ((1 - r) * table[(k + 257) & 65535] + r * table[(k + 258) & 65535]) * s;
  }

  // Sample the surface in polar coordinates so that distant clouds compress at the limb.
  const cx = 1167, cy = 813, radius = 736, sunX = 923;
  const sunY = cy - Math.sqrt(radius * radius - (sunX - cx) ** 2);
  for (let j = 0; j < canvas.height; j++) {
    for (let i = 0; i < canvas.width; i++) {
      const x = i / scale, y = j / scale;
      if (x < 310) continue;
      const dx = x - cx, dy = cy - y;
      const d = radius - Math.sqrt(dx * dx + dy * dy);
      const dist = Math.abs(d);
      const sun = Math.exp(-(((x - sunX) / 180) ** 2));
      const bright = 0.25 + 0.75 * sun;
      const grain = random() - 0.5;
      const dust = 0.44 + noise(x / 123, y / 114) * 0.53 + noise(x / 46, y / 46) * 0.21 + grain * 0.1;
      const sky = Math.exp(-dist / (d < 0 ? 84 : 70)) * dust;
      const scatter = sky * (0.42 + 0.75 * sun);
      const halo = Math.exp(-dist / (d < 0 ? 28 : 21)) * (0.41 + sun * 0.76);
      const edge = (0.76 * Math.exp(-dist / 4.6) + 0.64 * Math.exp(-dist / 1.6)) * bright;
      const rim = Math.exp(-dist / 0.95) * (0.33 + 0.88 * sun);
      let r = 12 + 49 * scatter + 52 * halo + 119 * edge + 160 * rim;
      let g = 13 + 29 * scatter + 26 * halo + 80 * edge + 169 * rim;
      let b = 19 + 124 * scatter + 100 * halo + 172 * edge + 163 * rim;
      if (d >= 0) {
        const u = Math.atan2(dx, dy) * radius * 0.013;
        const v = Math.sqrt(Math.max(0, d * (radius * 2 - d))) * 0.015;
        const n = noise(u, v) + noise(u * 3.2, v * 3.2) * 0.38;
        let q = u + n * 0.74, p = v * 1.51 - n * 0.8;
        let cloud = 0, amount = 0.51;
        for (let k = 0; k < 7; k++) {
          cloud += amount * Math.abs(2 * noise(q, p) - 1);
          amount *= 0.64;
          const tx = q * 1.8 + p * 0.82;
          p = -q * 0.82 + p * 1.8;
          q = tx + 23;
        }
        const light = Math.exp(-d / 62) * (0.28 + 0.94 * sun);
        const haze = light * (0.6 + 0.33 * dust);
        const surface = light * Math.max(0, cloud * 1.55 + n * 0.53 - 0.53 + grain * 0.14) ** 2;
        r = 13 + (r - 12) * 0.54 + 27 * haze + surface * 142;
        g = 13 + (g - 13) * 0.6 + 11 * haze + surface * 110;
        b = 20 + (b - 19) * 0.63 + 68 * haze + surface * 221;
      }
      const ray = Math.exp(-Math.abs(x - sunX) / 63 - Math.abs(y - sunY + (x - sunX) * 0.13) / 1.7);
      const light = Math.exp(-Math.sqrt((x - sunX) ** 2 + (y - sunY) ** 2) / 31) * 99 + 138 * ray;
      const start = 4 * (j * canvas.width + i);
      const speck = grain * (3.6 + 5 * sky);
      image.data[start] = r + speck + light;
      image.data[start + 1] = g + speck + light;
      image.data[start + 2] = b + speck + 0.87 * light;
      image.data[start + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  ctx.scale(scale, scale);
  for (let i = 0; i < 1420; i++) {
    const x = 314 + random() * (W - 314), y = random() * H;
    if ((x - cx) ** 2 + (y - cy) ** 2 < radius ** 2) continue;
    const size = 0.2 + random() ** 5 * 1.17;
    ctx.fillStyle = `rgba(219,209,255,${0.12 + 0.68 * random()})`;
    ctx.beginPath();
    ctx.arc(x, y, size * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }
  return canvas;
}

export default function Orbit() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const paint = requestAnimationFrame(() => {
      savedSky ??= createSky();
      ref.current?.getContext('2d')?.drawImage(savedSky, 0, 0);
    });
    return () => cancelAnimationFrame(paint);
  }, []);
  return (
    <div aria-hidden="true" className="orbit-sky pointer-events-none absolute inset-y-0 right-0">
      <canvas width={W * scale} height={H * scale} className="h-full w-full" ref={ref} />
      <svg className="absolute inset-0 size-full" viewBox="0 0 1280 302" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="sweep" x1="495" y1="246" x2="1250" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#b09aff" stopOpacity="0"/>
            <stop offset=".35" stopColor="#c0b4ff" stopOpacity=".42"/>
            <stop offset=".7" stopColor="#ede4ff" stopOpacity=".47"/>
            <stop offset="1" stopColor="#d5caff" stopOpacity=".22"/>
          </linearGradient>
          <radialGradient id="flame"><stop stopColor="#f3eaff"/><stop offset=".14" stopColor="#bfa8ff" stopOpacity=".77"/><stop offset="1" stopColor="#8164ff" stopOpacity="0"/></radialGradient>
        </defs>
        <path d="M460 276 Q787 185 980 122 T1360 44" stroke="url(#sweep)" strokeWidth=".85" />
        <path d="M561 265 Q1095 -67 1321 71" stroke="url(#sweep)" strokeWidth=".85"/>
        <path d="M537 232 Q1066 -115 1398 46" stroke="url(#sweep)" strokeDasharray="2 7" strokeWidth=".7" />
        <path d="M614 300 C876 207 1220 82 1301 115" stroke="url(#sweep)" strokeWidth=".8" opacity=".8" />
        {[[831, 109, 2.1], [1098, 132, 2.8], [1074, 41, 1.7]].map(([x,y,r], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r={r * 6} fill="url(#flame)" className="orbit-spark" style={{ animationDelay: `${-i * 1.7}s` }}/>
            <circle r={r} fill="#fff" />
          </g>
        ))}
      </svg>
      <i className="sky-moon" />
    </div>
  );
}
