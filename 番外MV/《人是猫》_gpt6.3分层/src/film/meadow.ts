import { at, dot, line, oval, shape, TAU, wash, white, type Pen } from './ink'
import { fill, puff } from './paper'

function cloudbank(c: Pen, x: number, y: number, scale: number) {
  at(c, x, y, 0, scale, () => {
    const d = 'M-310 0 Q-335 -65 -246 -68 C-270 -137 -187 -197 -146 -181 C-84 -357 75 -299 102 -168 Q145 -197 176 -115 C262 -143 298 -75 276 -48 Q337 -55 340 0Z'
    shape(c, d, '#fffdf2')
    shape(c, 'M-300 0 Q-267 -48 -194 -29 Q-213 -90 -125 -92 Q-115 -167 -54 -130 Q-24 -204 55 -156 C93 -143 92 -112 87 -84 Q133 -114 157 -60 Q258 -127 274 -14 L295 0Z', '#c7e6ff')
    line(c, 'M-325 7 H366 M213 31 H401 M-284 36 H-99', '#e8f8ff', 15)
  })
}

export function meadow(c: Pen, u: number, t: number, flowers: boolean) {
  fill(c, wash(c, '#75caff', '#defaff', 0, 527))
  dot(c, 1229, 190, 158, '#fff9bc4a')
  dot(c, 1229, 190, 110, '#fff5ab')
  cloudbank(c, 121 + u * 8, 365, 0.97)
  cloudbank(c, 1474 - u * 6, 384, 1.14)
  puff(c, 711 + u * 12, 160, 0.89, '#fffeefcc')
  puff(c, 660 - u * 18, 306, 0.66, '#fffefa')
  shape(c, 'M0 504 Q253 361 375 420 L556 306 Q594 270 639 322 L802 425 L970 343 Q998 311 1025 334 L1154 397 Q1281 428 1384 404 L1600 370 V718 H0Z', '#80b8cd')
  shape(c, 'M515 332 L578 323 L617 346 L661 337 L629 310 Q594 279 556 306Z', '#effff8')
  shape(c, 'M0 456 Q264 381 482 442 Q852 554 1143 419 Q1426 378 1600 452 V723 H0Z', '#64bda0')
  for (let i = 0; i < 45; i++) dot(c, i * 39, 530 + 14 * Math.cos(i * 75), 30 + 11 * Math.sin(i * 9), '#4ea880')
  shape(c, 'M0 485 Q624 555 1139 525 Q1407 520 1600 465 V904 H0Z', wash(c, '#a6db80', '#64c685', 510, 928))
  shape(c, 'M0 579 Q446 517 856 587 Q1307 668 1600 553 V631 Q1322 718 872 637 Q353 560 0 679Z', '#cbeb884a')
  for (let i = 0; i < 58; i++) {
    const x = i * 107 % 1600, y = 555 + (i * i * 117 % 274)
    const dx = 6 * Math.cos(3 * t + i)
    line(c, `M${x} ${y} l${dx + 6} -10 M${x - 4} ${y} l${dx - 4} -7`, '#58ae6b', 4)
    if (i % 5 === 1) dot(c, x + 26, y - 5, 5.3, '#fff6ba')
  }
  if (flowers) for (let i = 0; i < 20; i++) {
    const x = (i * 823) % 1600, y = 748 + 66 * Math.sin(i + 68)
    at(c, x, y, t * 0.3 + i, 0.65 + (i % 6) * 0.095, () => {
      for (let j = 0; j < 5; j++) {
        oval(c, 0, 10, 6, 9, i % 4 ? white : '#ffadb8')
        c.rotate(TAU / 5)
      }
      dot(c, 0, 0, 7, '#ffd359')
    })
  }
}