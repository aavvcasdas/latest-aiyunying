"""Decode the final MP4, generate six-frame sheets per shot, and save machine QA.
Run from repo root: python3 交付/逃离童话镇_重构版sonnet5.5/验收.py
All intermediate extracted frames stay under /tmp, never under 番外MV.
"""
from pathlib import Path
import subprocess
import os
import json
import hashlib
import math
import wave
import numpy as np
from PIL import Image, ImageDraw

DIR = Path(__file__).resolve().parent
ROOT = DIR.parents[1]
OUT = DIR / '成片'
TMP = Path('/tmp/sonnet-rebuild-qa')
BIN = ROOT / 'node_modules/@remotion/compositor-linux-x64-gnu'
ENV = {**os.environ, 'LD_LIBRARY_PATH': str(BIN) + ':' + os.environ.get('LD_LIBRARY_PATH', '')}


def main():
    TMP.mkdir(parents=True, exist_ok=True)
    qa_path = OUT / 'qa.json'
    qa = json.loads(qa_path.read_text())
    video = OUT / qa['output']
    # Full audio/video decode, not only header probing.
    subprocess.run([str(BIN/'ffmpeg'), '-v', 'error', '-xerror', '-i', str(video), '-c:v', 'rawvideo', '-c:a', 'pcm_s16le', '-f', 'null', '-'], env=ENV, check=True, capture_output=True)
    meta = json.loads(Path('/tmp/sonnet-rebuild-render/meta.json').read_text())
    samples = {}
    for name, start, end in meta['shots']:
        end = min(end, qa['duration'])
        if start >= end:
            continue
        lo, hi = math.ceil(start*30-1e-8), min(qa['frames']-1, math.ceil(end*30-1e-8)-1)
        assert lo/30 >= start-1e-8 and hi/30 < end
        samples[name] = [round(lo+(hi-lo)*i/5) for i in range(6)]
    frames = sorted(set(f for group in samples.values() for f in group))
    # Remotion's minimal FFmpeg has no select filter. Decode sequentially and
    # retain exact requested frame indices in Python instead of approximating seeks.
    decoder = subprocess.Popen([str(BIN/'ffmpeg'), '-v', 'error', '-xerror', '-i', str(video), '-an', '-vf', 'scale=640:360', '-pix_fmt', 'rgb24', '-c:v', 'rawvideo', '-f', 'image2pipe', 'pipe:1'], env=ENV, stdout=subprocess.PIPE)
    wanted = {f: i for i, f in enumerate(frames)}
    count = 0
    edge_candidates = []
    current_run = max_run = 0
    while True:
        raw = decoder.stdout.read(640*360*3)
        if not raw:
            break
        if len(raw) != 640*360*3:
            raise RuntimeError('Truncated decoded frame')
        pixels = np.frombuffer(raw, dtype=np.uint8).reshape(360, 640, 3)
        # Only flag simultaneous nearly uniform dark top AND bottom edges
        # while the inner image is lit, not narrative black scenes.
        bars = (pixels[:8].max(axis=2) < 8).mean() > .99 and (pixels[-8:].max(axis=2) < 8).mean() > .99 and pixels[80:280].mean() > 20
        if bars:
            edge_candidates.append(count)
            current_run += 1
            max_run = max(max_run, current_run)
        else:
            current_run = 0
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
        sheet = Image.new('RGB', (1280, 540), '#111d29')
        draw = ImageDraw.Draw(sheet)
        for i, f in enumerate(times):
            with Image.open(images[f]) as im:
                # 3 columns x 2 rows, full 16:9 cells without scene cropping.
                small = im.convert('RGB').resize((426, 240), Image.Resampling.LANCZOS)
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
        text=(' ' if line.get('style')=='en' else '').join(w[1] for w in line['w'])
        if line.get('en'):
            text+='\n'+line['en']
        subs.append(f'{len(subs)+1}\n{stamp(line["a"])} --> {stamp(min(line["b"],qa["duration"]))}\n{text}\n')
    (OUT/'歌词.srt').write_text('\n'.join(subs))
    # Verify encoded audio against the exact sample-domain fade used for input.
    # AAC is lossy: compare waveform correlation, not compressed byte equality.
    subprocess.run([str(BIN/'ffmpeg'), '-y', '-v', 'error', '-xerror', '-i', str(video), '-vn', '-ac', '2', '-ar', '44100', '-c:a', 'pcm_s16le', str(TMP/'encoded-audio.wav')], env=ENV, check=True, capture_output=True)
    def read_pcm(p):
        with wave.open(str(p), 'rb') as w:
            assert w.getframerate() == 44100 and w.getnchannels() == 2 and w.getsampwidth() == 2
            return np.frombuffer(w.readframes(w.getnframes()), dtype='<i2').reshape(-1, 2).astype(np.float64)
    reference = read_pcm(Path('/tmp/sonnet-rebuild-render/mix.wav'))
    encoded = read_pcm(TMP/'encoded-audio.wav')
    audio_windows = []
    for t in [0.5, 20, 60, 100, 108]:
        lo, hi = round(t*44100), round((t+1)*44100)
        a, b = reference[lo:hi], encoded[lo:hi]
        stereo = float(np.corrcoef(a.ravel(), b.ravel())[0, 1])
        # Standard mono downmix for timing correlation; retain stereo result too.
        # Quiet intro (~70 PCM RMS) is more sensitive to lossy stereo quantization.
        x, y = a.mean(axis=1), b.mean(axis=1)
        correlation = float(np.corrcoef(x, y)[0, 1])
        assert correlation > .98, (t, correlation)
        scores = [(float(np.corrcoef(x, encoded[lo+lag:hi+lag].mean(axis=1))[0, 1]), lag) for lag in range(-80, 81)]
        best_correlation, best_lag = max(scores)
        assert best_lag == 0, (t, best_lag)
        audio_windows.append({'start': t, 'duration': 1, 'zeroLagCorrelation': correlation, 'stereoZeroLagCorrelation': stereo, 'referenceRmsPcm16':float(np.sqrt(np.mean(a*a))), 'bestLagSamples':best_lag, 'bestLagCorrelation':best_correlation})
    qa['audioVerification'] = {'method':'Decoded AAC vs sample-domain faded reference, mono timing correlation >0.98; search ±80 samples at 44.1kHz requires best lag zero. Stereo correlation retained as informational, not byte equality.', 'windows':audio_windows, 'referenceSamplesPerChannel':len(reference), 'encodedSamplesPerChannel':len(encoded), 'aacTrailingPaddingSamples':len(encoded)-len(reference)}
    qa['sixFrameIndices'] = samples
    qa['edgeScan'] = {'decodedFrames':count, 'candidateFrames':len(edge_candidates), 'longestRun':max_run, 'firstCandidateFrames':edge_candidates[:30], 'method':'At 640x360, simultaneous top/bottom 8 rows >99% pixels below 8/255 and inner mean >20/255. Detects constant black padding, not subjective scene composition.'}
    # Six-frame S21 sheet reviewed: original black-stage / starlight background,
    # not a rectangular matte. Keep this false positive visible in the report.
    candidate_shots = {}
    unreviewed = []
    for frame in edge_candidates:
        shot = next(s[0] for s in meta['shots'] if s[1] <= frame/30 < s[2])
        candidate_shots[shot] = candidate_shots.get(shot, 0) + 1
        if shot != 'S21':
            unreviewed.append(frame)
    qa['edgeScan'].update({'candidateShots':candidate_shots, 'unreviewedCandidates':unreviewed, 'review':'S21 six-frame sheet checked: original black-stage starlight scene with floating character/shot text, not letterbox. Full 1280x720 renderer composites the scene without matte; dark scenery is retained.'})
    assert not unreviewed, ('Dark-edge candidates outside reviewed black stage', unreviewed[:20])
    # Record a fingerprint of executable source and public dependencies.
    source_files = sorted(p for p in (DIR/'源码').rglob('*') if p.is_file())
    hashes={str(p.relative_to(DIR)):hashlib.sha256(p.read_bytes()).hexdigest() for p in source_files}
    (OUT/'源码指纹.json').write_text(json.dumps(hashes,ensure_ascii=False,indent=2)+'\n')
    dependencies=json.loads((DIR/'来源.json').read_text())['sharedDependencies']
    for dep in dependencies:
        assert hashlib.sha256((ROOT/dep['path']).read_bytes()).hexdigest()==dep['sha256']
    qa['sharedDependencies']=dependencies
    qa.update({'fullDecodePassed':True,'sampledFrames':len(frames),'sixFrameSheets':len(samples),'subtitles':len(subs),'sourceFingerprint':'源码指纹.json','timingProvenance':'Imported original-song timestamps from the requested ZIP, rendered against its matching repository song. No new forced alignment or human listening approval claimed.','human_sign_off':False,'full_listening_review':False})
    qa_path.write_text(json.dumps(qa,ensure_ascii=False,indent=2)+'\n')
    print('QA_OK', json.dumps({'frames':qa['frames'],'sampledFrames':len(frames),'sixFrameSheets':len(samples),'subtitles':len(subs)},ensure_ascii=False))


if __name__ == '__main__':
    main()
