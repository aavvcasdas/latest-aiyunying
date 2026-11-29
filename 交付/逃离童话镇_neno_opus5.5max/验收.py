"""Decode the final MP4, generate six-frame sheets per shot, and save machine QA.
Run from repo root: python3 交付/逃离童话镇_neno_opus5.5max/验收.py
All intermediate extracted frames stay under /tmp, never under 番外MV.
"""
from pathlib import Path
import subprocess
import os
import json
import hashlib
from PIL import Image, ImageDraw

DIR = Path(__file__).resolve().parent
ROOT = DIR.parents[1]
OUT = DIR / '成片'
TMP = Path('/tmp/escape-neno-qa')
BIN = ROOT / 'node_modules/@remotion/compositor-linux-x64-gnu'
ENV = {**os.environ, 'LD_LIBRARY_PATH': str(BIN) + ':' + os.environ.get('LD_LIBRARY_PATH', '')}


def main():
    TMP.mkdir(parents=True, exist_ok=True)
    qa_path = OUT / 'qa.json'
    qa = json.loads(qa_path.read_text())
    video = OUT / qa['output']
    # Full audio/video decode, not only header probing.
    subprocess.run([str(BIN/'ffmpeg'), '-v', 'error', '-xerror', '-i', str(video), '-c:v', 'rawvideo', '-c:a', 'pcm_s16le', '-f', 'null', '-'], env=ENV, check=True, capture_output=True)
    meta = json.loads(Path('/tmp/escape-neno-render/meta.json').read_text())
    samples = {}
    for name, start, end in meta['shots']:
        end = min(end, qa['duration'])
        if start >= end:
            continue
        lo, hi = round(start*30), min(qa['frames']-1, round(end*30)-1)
        samples[name] = [round(lo+(hi-lo)*i/5) for i in range(6)]
    frames = sorted(set(f for group in samples.values() for f in group))
    # Remotion's minimal FFmpeg has no select filter. Decode sequentially and
    # retain exact requested frame indices in Python instead of approximating seeks.
    decoder = subprocess.Popen([str(BIN/'ffmpeg'), '-v', 'error', '-xerror', '-i', str(video), '-an', '-vf', 'scale=640:360', '-pix_fmt', 'rgb24', '-c:v', 'rawvideo', '-f', 'image2pipe', 'pipe:1'], env=ENV, stdout=subprocess.PIPE)
    wanted = {f: i for i, f in enumerate(frames)}
    count = 0
    while True:
        raw = decoder.stdout.read(640*360*3)
        if not raw:
            break
        if len(raw) != 640*360*3:
            raise RuntimeError('Truncated decoded frame')
        if count in wanted:
            Image.frombytes('RGB', (640, 360), raw).save(TMP/f'f{wanted[count]+1:04d}.jpg', quality=95)
        count += 1
    decoder.stdout.close()
    assert decoder.wait() == 0
    assert count == qa['frames'], (count, qa['frames'])
    images = {f: TMP/f'f{i+1:04d}.jpg' for i, f in enumerate(frames)}
    sheets = OUT / '逐镜六帧'
    sheets.mkdir(exist_ok=True)
    overview = Image.new('RGB', (4*320, ((len(samples)+3)//4)*202), '#111d29')
    ov = ImageDraw.Draw(overview)
    for n, (name, times) in enumerate(samples.items()):
        sheet = Image.new('RGB', (1280, 2*384), '#111d29')
        draw = ImageDraw.Draw(sheet)
        for i, f in enumerate(times):
            with Image.open(images[f]) as im:
                small = im.convert('RGB').resize((640, 360), Image.Resampling.LANCZOS)
            x, y = i%2*640, i//2*256
            # 3 columns x 2 rows gives full 16:9 cells with no image cropping.
            small = small.resize((426, 240), Image.Resampling.LANCZOS)
            x, y = i%3*426, i//3*270
            sheet.paste(small, (x, y))
            draw.text((x+8, y+242), f'{name} | frame {f} | {f/30:.3f}s', fill='#ffffff')
        sheet = sheet.crop((0, 0, 1280, 540))
        sheet.save(sheets/f'{name}.jpg', quality=90)
        with Image.open(images[times[2]]) as im:
            thumb=im.convert('RGB').resize((320,180),Image.Resampling.LANCZOS)
        x, y = n%4*320, n//4*202
        overview.paste(thumb,(x,y));ov.text((x+6,y+182), f'{name}  {times[2]/30:.2f}s',fill='#ffffff')
    overview.save(OUT/'分镜总览.jpg', quality=92)
    with Image.open(images[samples['C4'][2]] if 'C4' in samples else images[frames[len(frames)//2]]) as im:
        im.save(OUT/'封面.jpg', quality=94)
    # Export timings straight from the same runtime lines, never hand-enter them.
    def stamp(t):
        ms=round(t*1000)
        return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
    subs=[]
    for line in meta['lines']:
        text=(' ' if line.get('kind')=='en' else '').join(w[1] for w in line['w'])
        if line.get('tr'):
            text+='\n'+line['tr']
        subs.append(f'{len(subs)+1}\n{stamp(line["a"])} --> {stamp(min(line["b"],qa["duration"]))}\n{text}\n')
    (OUT/'歌词.srt').write_text('\n'.join(subs))
    # Record a fingerprint of executable source and public dependencies.
    source_files = sorted(p for p in (DIR/'源码').rglob('*') if p.is_file())
    hashes={str(p.relative_to(DIR)):hashlib.sha256(p.read_bytes()).hexdigest() for p in source_files}
    (OUT/'源码指纹.json').write_text(json.dumps(hashes,ensure_ascii=False,indent=2)+'\n')
    qa.update({'fullDecodePassed':True,'sampledFrames':len(frames),'sixFrameSheets':len(samples),'subtitles':len(subs),'sourceFingerprint':'源码指纹.json','timingProvenance':'Imported original-song timestamps from the requested ZIP, rendered against its matching repository song. No new forced alignment or human listening approval claimed.','human_sign_off':False,'full_listening_review':False})
    qa_path.write_text(json.dumps(qa,ensure_ascii=False,indent=2)+'\n')
    print('QA_OK', json.dumps({'frames':qa['frames'],'sampledFrames':len(frames),'sixFrameSheets':len(samples),'subtitles':len(subs)},ensure_ascii=False))


if __name__ == '__main__':
    main()
