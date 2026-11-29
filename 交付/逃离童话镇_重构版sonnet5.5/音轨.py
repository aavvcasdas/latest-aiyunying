"""Prepare the source project's linear fade without requiring FFmpeg afade.
Temporary WAVs only; missing source/decoder errors are fatal.
"""
from pathlib import Path
import os
import subprocess
import wave
import numpy as np

DIR = Path(__file__).resolve().parent
ROOT = DIR.parents[1]
TMP = Path('/tmp/sonnet-rebuild-render')
BIN = ROOT / 'node_modules/@remotion/compositor-linux-x64-gnu'
SONG = DIR.parent / '逃离童话镇_neno_opus5.5max/源码/public/audio/song.mp3'
TMP.mkdir(exist_ok=True, parents=True)
env = {**os.environ, 'LD_LIBRARY_PATH': str(BIN)+':'+os.environ.get('LD_LIBRARY_PATH', '')}
subprocess.run([str(BIN/'ffmpeg'), '-y', '-v', 'error', '-xerror', '-i', str(SONG), '-t', '111.5', '-ac', '2', '-ar', '44100', '-c:a', 'pcm_s16le', str(TMP/'decoded.wav')], env=env, check=True)
with wave.open(str(TMP/'decoded.wav'), 'rb') as w:
    assert w.getnchannels() == 2 and w.getsampwidth() == 2 and w.getframerate() == 44100
    pcm = np.frombuffer(w.readframes(w.getnframes()), dtype='<i2').reshape(-1, 2)
count = round(111.5*44100)
assert len(pcm) == count
# Original Player: clamp(1 - (t - 104.2) / 6.8, 0, 1).
gain = np.clip((111.0-np.arange(count)/44100)/6.8, 0, 1)
faded = np.rint(pcm.astype(np.float64)*gain[:, None]).clip(-32768, 32767).astype('<i2')
with wave.open(str(TMP/'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(44100); w.writeframes(faded.tobytes())
print('AUDIO_OK', count, 'samples per channel; linear fade 104.2–111.0s')
