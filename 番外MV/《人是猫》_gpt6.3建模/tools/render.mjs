import { chromium } from 'playwright';
import { once } from 'node:events';
import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Run against Vite so that the player and the offline movie share one clock,
// one rig and one set of fonts. No real-time screen recording or frame drops.
const [task = 'movie', ...times] = process.argv.slice(2);
const {
  URL_BASE = 'http://localhost:5173/',
  WIDTH = '1280',
  FPS = '24',
  ANGLE,
  CAPTIONS = '0',
  OUT = 'public/hito-wa-neko.mp4',
  AUDIO = 'public/hitowaneko.mp3',
  SRT = 'public/hito-wa-neko.srt',
  FFMPEG = 'ffmpeg',
} = process.env;
const width = Number(WIDTH),
  fps = Number(FPS);

function srtClock(t) {
  return new Date(Math.round(t * 1000)).toISOString().slice(11, 23).replace('.', ',');
}

async function writeCaptions(page) {
  const { lyrics, DURATION } = await page.evaluate(async () => {
    const { lyrics, DURATION } = await import('/src/mv/lyrics.ts');
    return { lyrics, DURATION };
  });
  const lines = [];
  for (const [i, [time, vocal, translation, reading]] of lyrics.entries()) {
    if (!vocal) continue;
    const until = lyrics[i + 1]?.[0] ?? DURATION;
    if (until <= time) throw new Error('Overlapping cue: ' + vocal);
    const words = translation ? `${vocal}   ${translation}\n${reading}` : vocal;
    lines.push(`${lines.length + 1}\n${srtClock(time)} --> ${srtClock(until)}\n${words}\n`);
  }
  await writeFile(SRT, lines.join('\n'));
  console.log(`Wrote ${lines.length} cues to ${SRT}`);
}

const args = ANGLE
  ? ['--enable-gpu', '--ignore-gpu-blocklist', '--use-gl=angle', `--use-angle=${ANGLE}`]
  : ['--enable-unsafe-swiftshader'];
const browser = await chromium.launch({ args: [...args, '--disable-dev-shm-usage'] });
try {
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error(e));
  page.on('console', (m) => {
    if (m.type() === 'error') console.error(m.text());
  });
  await page.route(URL_BASE, (r) =>
    r.fulfill({ contentType: 'text/html', body: '<link rel="stylesheet" href="/src/index.css"><canvas></canvas>' }),
  );
  await page.goto(URL_BASE);
  if (task === 'movie' || task === 'subs') await writeCaptions(page);
  if (task !== 'subs') await render(page);
} finally {
  await browser.close();
}

async function render(page) {
  const duration = await page.evaluate(async (width) => {
    const { Film, DURATION, fontsReady } = await import('/src/mv/film.ts');
    await fontsReady();
    const film = (window.film = new Film(document.querySelector('canvas')));
    film.resize(width, Math.round((width * 9) / 16));
    return DURATION;
  }, width);

  if (task === 'cast') {
    // Transparent isolated character renders only. The moving graphic field
    // and all lettering stay procedural even on a device without WebGL.
    await mkdir('public/cast', { recursive: true });
    for (const name of ['whale', 'fish']) {
      const url = await page.evaluate((name) => {
        const { whale, fish, stage, renderer, scene, camera } = film;
        const lead = name === 'whale';
        whale.root.visible = lead;
        fish.root.visible = !lead;
        const subject = lead ? whale : fish;
        const w = lead ? 408 : 282,
          h = lead ? 464 : 200;
        renderer.setSize(4 * w, 4 * h, false);
        camera.right = w;
        camera.top = h;
        camera.updateProjectionMatrix();
        stage.position.set(0, 0, 0);
        subject.root.position.set(lead ? 161 : 170, h - (lead ? 157 : 110), 0);
        if (lead) whale.act(0.4, 0.23, { mood: 'wink', gesture: 'pounce', tilt: 0.12, turn: -0.15, nod: -0.028 });
        else fish.act(0.4, 'smile', true, true);
        renderer.render(scene, camera);
        return renderer.domElement.toDataURL('image/webp', 0.97);
      }, name);
      await writeFile(`public/cast/${name}.webp`, Buffer.from(url.split(',')[1], 'base64'));
    }
  } else if (task === 'shots') {
    await mkdir('shots', { recursive: true });
    for (const time of times) {
      const data = await page.evaluate(
        ([t, cc]) => {
          if (t < 0) film.cover(1);
          else film.seek(t, cc);
          return film.canvas.toDataURL('image/jpeg', 0.96);
        },
        [Number(time), CAPTIONS === '1'],
      );
      await writeFile(join('shots', `${time}.jpg`), Buffer.from(data.split(',')[1], 'base64'));
    }
  } else if (task === 'movie') {
    const start = Number(process.env.START || 0),
      finish = Number(process.env.END || duration);
    const total = Math.ceil((finish - start) * fps);
    const subs =
      CAPTIONS === '0' && start === 0
        ? [
            '-i',
            SRT,
            '-map',
            '0:v',
            '-map',
            '1:a',
            '-map',
            '2:s',
            '-c:s',
            'mov_text',
            '-metadata:s:s:0',
            'language=zho',
            '-disposition:s:0',
            '0',
          ]
        : [];
    const encoder = spawn(
      FFMPEG,
      [
        '-v',
        'error',
        '-y',
        '-f',
        'image2pipe',
        '-framerate',
        FPS,
        '-vcodec',
        'mjpeg',
        '-i',
        'pipe:0',
        '-ss',
        String(start),
        '-i',
        AUDIO,
        ...subs,
        '-t',
        String(finish - start),
        '-pix_fmt',
        'yuv420p',
        '-vf',
        'scale=in_range=pc:out_range=tv:out_color_matrix=bt709',
        '-colorspace',
        'bt709',
        '-color_trc',
        'bt709',
        '-color_primaries',
        'bt709',
        '-c:v',
        'libx264',
        '-threads',
        '2',
        '-preset',
        'veryfast',
        '-crf',
        process.env.CRF || '21',
        '-g',
        String(fps * 2),
        '-c:a',
        'aac',
        '-b:a',
        '224k',
        '-movflags',
        '+faststart',
        OUT,
      ],
      { stdio: ['pipe', 'inherit', 'inherit'] },
    );
    const finished = once(encoder, 'close');
    const before = Date.now();
    for (let i = 0; i < total; i++) {
      const data = await page.evaluate(
        ([t, cc]) => {
          film.seek(t, cc);
          return film.canvas.toDataURL('image/jpeg', 0.965).split(',')[1];
        },
        [start + i / fps, CAPTIONS === '1'],
      );
      if (!encoder.stdin.write(Buffer.from(data, 'base64'))) await once(encoder.stdin, 'drain');
      if (i % Math.max(24, fps * 2) === 0 || i === total - 1)
        console.log(`${i + 1}/${total} frames, ${(Date.now() - before) / 1000}s`);
    }
    encoder.stdin.end();
    const [status] = await finished;
    if (status) throw new Error('Encoding failed');
  } else throw new Error('Expected cast, shots, subs or movie');
}
