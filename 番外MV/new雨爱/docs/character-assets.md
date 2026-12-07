# Project Character Assets

The MV reuses the existing cast from the user-provided project:

https://github.com/aavvcasdas/latest-aiyunying/tree/arena/0e077de6-latest-aiyunying/

## Source Files

- `src/assets/cast/project-atlas.png` is an unchanged copy of `人物/atlas.png`.
- `src/assets/cast/project-atlas.json` is the matching coordinate manifest from `通用模板/engine/assets/cast_atlas.json`.
- `src/assets/cast/project-actions.json` retains the project's original animation frames, frame rates, and loop flags.
- The eight individual portrait PNGs are exact crops of the original atlas. No repainting, recoloring, or generated substitutes are used.

Atlas SHA-256: `16681c7b253e194556e97043e44b83069c05ed9ea1eb9eaf8ffaa4d832535793`

The active animated roster is `whale`, `claude`, `gpt`, `gemini`, `kimi`, `zai`, `qwen`, and `doubao`, matching the characters with existing animation assets in the project.

## Rendering

Original RGBA animation frames are displayed on camera-facing planes inside the three.js scene. Lighting, sets, rain, fish, bowls, umbrellas, and other props remain three-dimensional. This is a 2.5D composition, not a claim that the original character illustrations are fully modeled or skeleton-rigged 3D characters.

Missing animation keys fail explicitly instead of replacing a character with another design. Camera and action state is reset on every evaluated frame, including backwards seeking. The player preloads the atlas before enabling playback.

## Checks

```sh
node scripts/check-mv.mjs
npx tsc --noEmit
npm run build
```

Source artwork is credited to the supplied project; this document does not grant or change any upstream license. No changes are pushed to the remote repository by this application.
## Collision rules (no clipping)

- Character cards stay parallel to the camera plane, so two cards at different depths can never cut through each other.
- Held props use sockets in front of the card. Umbrella rims are placed above the head of the tallest character in the shot; a bowl worn as a hat sits above the head, not inside it.
- Falling fish treat characters, trees and lamp posts as solid columns and are moved aside before they start falling. Umbrella canopies and bowl rims are surfaces: a fish lands on the highest one under it.
- Seats, tables, tissue boxes and the chased fish in the finale are positioned so that no opaque sprite pixel is inside a prop.

A frame-by-frame audit sampled the whole film every 0.25 s (525 samples) and counted opaque sprite pixels inside props, card-on-card crossings, and fish inside canopies, scenery or characters. Before the fixes: 537 sprite-in-prop hits, 17 fish-in-canopy, 13 fish-in-character. After: 0, 0 and 1, plus 2 fish touching the window frame in the sill shot.

## MP4 export

The export button renders every frame offline in the browser (three.js scene, captions, lyrics, fades), encodes H.264 with WebCodecs and muxes the original BGM into an MP4. Choose 720p or 540p. Nothing is uploaded.

Audio is AAC where the browser can encode it (Chrome, Edge and Safari on Windows, macOS, Android, iOS). Desktop Linux Chromium cannot encode AAC, so the audio track falls back to Opus inside the MP4: it plays in Chrome, Firefox and VLC but not in every system player. Browsers without a WebCodecs H.264 encoder fall back to real-time recording.
