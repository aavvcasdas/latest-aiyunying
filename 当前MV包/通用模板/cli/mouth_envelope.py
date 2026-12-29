#!/usr/bin/env python3
"""PCM16 WAV -> deterministic RMS mouth cues. No video rendering, no ASR/phoneme claim.
Usage: python3 通用模板/cli/mouth_envelope.py input.wav output.json --offset 0
If your source is MP3/AAC, decode to PCM16 WAV externally first. Audio is not modified.
"""
import argparse
import array
import hashlib
import json
import math
from pathlib import Path
import sys
import wave


def envelope(source, offset=0.0, window=0.04, floor=0.015):
    if not all(math.isfinite(v) for v in (offset, window, floor)) or window <= 0 or floor < 0:
        raise ValueError('invalid RMS settings')
    with wave.open(str(source), 'rb') as wav:
        if wav.getsampwidth() != 2 or wav.getcomptype() != 'NONE':
            raise ValueError('requires uncompressed PCM16 WAV')
        rate, channels = wav.getframerate(), wav.getnchannels()
        size = max(1, round(rate * window))
        blocks, frame = [], 0
        while True:
            raw = wav.readframes(size)
            if not raw:
                break
            values = array.array('h', raw)
            if sys.byteorder != 'little':
                values.byteswap()
            # All channels: anti-phase stereo must not cancel to silence.
            rms = math.sqrt(sum(v * v for v in values) / len(values)) / 32768
            count = len(values) // channels
            blocks.append((offset + frame / rate, offset + (frame + count) / rate, rms))
            frame += count
    peak = max((v for _, _, v in blocks), default=0)
    return [{'start': a, 'end': b, 'open': round(min(1, max(0, (v - floor) / max(peak - floor, 1e-9))), 5)} for a, b, v in blocks]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    parser.add_argument('output', type=Path)
    parser.add_argument('--offset', type=float, default=0)
    args = parser.parse_args()
    if args.source.resolve() == args.output.resolve():
        parser.error('output cannot overwrite source audio')
    result = {'method': 'PCM16 RMS 40ms; amplitude only, not phonemes',
              'source_sha256': hashlib.sha256(args.source.read_bytes()).hexdigest(),
              'cues': envelope(args.source, args.offset)}
    # Exclusive creation: do not accidentally overwrite an authored cue table.
    with args.output.open('x', encoding='utf-8') as f:
        json.dump(result, f, ensure_ascii=False, indent=2)
        f.write('\n')


if __name__ == '__main__':
    main()
