import jp from "./assets/jp.woff2";
import cn from "./assets/cn.woff2";
import brush from "./assets/brush.woff2";

let p: Promise<void> | null = null;
export function loadFonts() {
  if (p) return p;
  const list: [string, string][] = [
    ["MVJP", jp],
    ["MVCN", cn],
    ["MVBrush", brush],
  ];
  p = Promise.all(
    list.map(async ([name, url]) => {
      const f = new FontFace(name, `url(${url})`);
      await f.load();
      document.fonts.add(f);
    }),
  ).then(() => undefined);
  return p;
}
