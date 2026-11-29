#!/bin/bash
# 从原分支恢复曲子与字体（沙箱重置后执行）
B="https://raw.githubusercontent.com/aavvcasdas/latest-aiyunying/arena/e3350838-latest-aiyunying"
enc(){ python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$1"; }
mkdir -p src/assets/fonts
[ -s src/assets/song.mp3 ] || curl -sL "$B/$(enc '逃离童话镇.mp3')" -o src/assets/song.mp3
for f in cute0 cute1 brush0 brush1 hei0 hei1; do
  [ -s src/assets/fonts/$f.woff2 ] || curl -sL "$B/$(enc "番外MV/逃离童话镇opus5.5max/src/assets/fonts/$f.woff2")" -o src/assets/fonts/$f.woff2
done
ls -la src/assets/song.mp3 src/assets/fonts | head -12
# 浏览器系统依赖（截图/自测用）
sudo -n apt-get update >/dev/null 2>&1
sudo -n apt-get install -y libnspr4 libnss3 libatk1.0-0 libatk-bridge2.0-0 libcups2 libdrm2 libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 libgbm1 libasound2 libpango-1.0-0 libcairo2 >/dev/null 2>&1
true
