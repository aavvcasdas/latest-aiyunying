# Deterministic frame-capture contract

Use this contract for new browser MV pages. Legacy `__mv.render` / `__mvRender` /
`__seek` hooks remain readable by `tools/shoot_vite_mv.mjs`,
`tools/shoot_opus_mv.mjs` and the canonical adapter, but new delivery work should
expose `window.__FILM__`.

## Interface

```ts
interface FilmAdapter {
  ready: () => boolean;
  duration: number;   // seconds
  fps: number;
  render: (t: number) => void | string; // render exactly time t; string return is ignored
  dispose?: () => void;
}
```

`render(t)` must be a pure function of `t`: no `Date.now()`, `Math.random()`, hidden
counters, audio-clock corrections, or reliance on previously rendered frames. The
page may keep a real-time preview loop, but the capture script saves the real rAF,
freezes the page loop, and then renders exact frames.

## Capture

```bash
npm run capture:film -- --dist <构建目录> --out /tmp/frames --dur 30 --fps 30 --w 1280 --h 720
npm run capture:film -- --dist <构建目录> --out /tmp/frames --dur 30 --format jpeg --quality 95
```

`tools/shoot_film_adapter.mjs` defaults to lossless PNG frames. Pass
`--format jpeg --quality 95` only for a quick compatibility check. Encode frames
with `python3 tools/encode_frames.py --frames /tmp/frames --audio <音轨> --out <成片.mp4>`;
that script discovers PNG or JPEG sequences and uses the same defaults.

## Shared defaults

`tools/render_defaults.json` is the single source for JS and Python:

| key | value | why |
| --- | --- | --- |
| `imageFormat` | `png` | no JPEG generation before H.264 |
| `crf` | `16` | higher-quality H.264 master |
| `maxrate` | `12000k` | enough headroom for 1080p |
| `visualQuality.bloomScale` | `0.45` | less halo on ~90px sprites |
| `visualQuality.bloomThreshold` | `0.95` | keep white aprons from burning out |
| `visualQuality.chromaticBaseline` | `0` | no permanent red/blue fringe |
| `visualQuality.grain` | `0` | no synthetic grain before encoding |
| `visualQuality.supersample` | `2` | 2× render target, then downsample |
| `visualQuality.atlasFilter` | `nearest` | preserve pixel-art edges |
| `visualQuality.pixelSmoothing` | `0.28` | one-pixel master_soft coverage + gentle cross-sample blend for 本鲸 only |

When requested, the quality demo computes the after image from these values;
the before image simulates the old JPEG + bloom + chromatic chain. Historical
comparison files are not required inputs.

## Human sign-off

For authorized delivery of a real frame sequence, check motion with
`npm run qa:motion -- --frames /tmp/frames --out /tmp/mv-qa` (substitute the
actual temporary directories). This is not a prerequisite for media analysis.
Automated checks cannot approve framing, occlusion, taste or lyric sync. Record
the full human viewing and listening review in the agreed sign-off location,
or report it as pending. The former `docs/quality_comparison/human_sign_off.md`
is historical, not permission to recreate or sign it on someone's behalf.
