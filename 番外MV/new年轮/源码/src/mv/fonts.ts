import notoUrl from '../assets/fonts/noto-serif-sc-700-sub.ttf';
import zcoolUrl from '../assets/fonts/zcool-xiaowei-sub.ttf';

export const FONT_URLS = {
  noto: notoUrl,
  zcool: zcoolUrl,
};

let loaded = false;

export async function loadMvFonts(): Promise<void> {
  if (loaded) return;
  const faces = [
    new FontFace('Noto Serif SC', `url(${notoUrl})`, { weight: '600', style: 'normal' }),
    new FontFace('Noto Serif SC', `url(${notoUrl})`, { weight: '700', style: 'normal' }),
    new FontFace('ZCOOL XiaoWei', `url(${zcoolUrl})`, { weight: '400', style: 'normal' }),
  ];
  await Promise.all(
    faces.map(async (f) => {
      await f.load();
      document.fonts.add(f);
    }),
  );
  await document.fonts.ready;
  loaded = true;
}
