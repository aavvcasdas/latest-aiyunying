// 在本文件夹里运行：node --test
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { createHdCharacters, oldFrameScale } from "./hd-characters.mjs";

const local = (name) => new URL(name, import.meta.url);
const readJson = (name) => JSON.parse(readFileSync(local(name), "utf8"));

const data = readJson("hd-characters.json");
const actions = readJson("actions.json");
const ATLAS_WIDTH = 4096;
const ATLAS_HEIGHT = 3840;
const CHARACTERS = ["whale", "bigfish", "gpt", "claude", "gemini"];

const poseCells = CHARACTERS.flatMap((character) =>
  data.pose[character].map((pose) => `${character}.${pose}`),
);

/** 假画布：跟踪变换矩阵，记下图像最终落在画布上的范围。 */
function recordingContext() {
  let matrix = [1, 0, 0, 1, 0, 0];
  const stack = [];
  const drawn = [];
  const multiply = ([a, b, c, d, e, f], [A, B, C, D, E, F]) => [
    a * A + c * B,
    b * A + d * B,
    a * C + c * D,
    b * C + d * D,
    a * E + c * F + e,
    b * E + d * F + f,
  ];

  return {
    drawn,
    save: () => stack.push(matrix),
    restore: () => (matrix = stack.pop()),
    translate: (x, y) => (matrix = multiply(matrix, [1, 0, 0, 1, x, y])),
    scale: (x, y) => (matrix = multiply(matrix, [x, 0, 0, y, 0, 0])),
    rotate: (angle) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      matrix = multiply(matrix, [cos, sin, -sin, cos, 0, 0]);
    },
    drawImage: (_image, sx, sy, sw, sh, dx, dy, dw, dh) => {
      const [a, b, c, d, e, f] = matrix;
      const corners = [
        [dx, dy],
        [dx + dw, dy],
        [dx, dy + dh],
        [dx + dw, dy + dh],
      ].map(([x, y]) => [a * x + c * y + e, b * x + d * y + f]);
      const xs = corners.map(([x]) => x);
      const ys = corners.map(([, y]) => y);
      drawn.push({
        source: [sx, sy, sw, sh],
        left: Math.min(...xs),
        right: Math.max(...xs),
        top: Math.min(...ys),
        bottom: Math.max(...ys),
      });
    },
  };
}

const near = (actual, expected, tolerance, message) =>
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `${message}：得到 ${actual}，应接近 ${expected}`,
  );

test("五个角色共 83 个姿势，每个都有对应格子", () => {
  assert.equal(poseCells.length, 83);
  for (const name of poseCells) assert.ok(data.cells[name], `缺少格子 ${name}`);
});

test("格子都在图集范围内，姿势之间不重叠", () => {
  for (const [name, [x, y, width, height]] of Object.entries(data.cells)) {
    const inside =
      x >= 0 && y >= 0 && x + width <= ATLAS_WIDTH && y + height <= ATLAS_HEIGHT;
    assert.ok(inside, `${name} 超出图集`);
  }

  poseCells.forEach((first, index) => {
    const [ax, ay, aw, ah] = data.cells[first];
    for (const second of poseCells.slice(index + 1)) {
      const [bx, by, bw, bh] = data.cells[second];
      const overlaps = ax < bx + bw && bx < ax + aw && ay < by + bh && by < ay + ah;
      assert.ok(!overlaps, `${first} 和 ${second} 重叠`);
    }
  });
});

test("每个动作帧都指向存在的格子", () => {
  for (const [name, [cell]] of Object.entries(data.frames)) {
    assert.ok(data.cells[cell], `${name} 指向不存在的格子 ${cell}`);
  }
});

test("五个角色的动作所用的帧全部可用", () => {
  const hd = createHdCharacters(data, null);
  for (const character of CHARACTERS) {
    for (const [action, { frames }] of Object.entries(actions[character])) {
      for (const frame of frames) assert.ok(hd.has(frame), `${character}.${action} 缺少 ${frame}`);
    }
  }
});

test("站姿的脚底落在站立点，身高等于 height × unit", () => {
  const hd = createHdCharacters(data, null);
  const unit = 8;
  for (const character of CHARACTERS) {
    const ctx = recordingContext();
    hd.drawPose(ctx, character, "idle", 960, 900, unit);
    const [{ top, bottom }] = ctx.drawn;
    near(bottom, 900, unit, `${character} 脚底位置`);
    near(900 - top, hd.height(character) * unit, unit * 1.6, `${character} 身高`);
  }
});

test("翻转帧以站立点为轴左右对称", () => {
  const cell = ["whale.offer", 0, 0, 1, 1, 0];
  const hd = createHdCharacters(
    { ...data, frames: { normal: [...cell, 0], flipped: [...cell, 1] } },
    null,
  );
  const ctx = recordingContext();
  hd.drawFrame(ctx, "normal", 500, 900, 8);
  hd.drawFrame(ctx, "flipped", 500, 900, 8);
  const [normal, flipped] = ctx.drawn;
  near(flipped.left, 1000 - normal.right, 1e-6, "左边缘");
  near(flipped.right, 1000 - normal.left, 1e-6, "右边缘");
  near(flipped.bottom, normal.bottom, 1e-6, "脚底位置");
});

test("名字写错会直接报错", () => {
  const hd = createHdCharacters(data, null);
  const ctx = recordingContext();
  assert.equal(hd.has("act_doubao_idle_0"), false);
  assert.throws(() => hd.drawFrame(ctx, "act_doubao_idle_0", 0, 0, 1), /没有这一帧/);
  assert.throws(() => hd.drawPose(ctx, "whale", "fly", 0, 0, 1), /没有这个姿势/);
  assert.equal(ctx.drawn.length, 0);
});

test("旧图倍数换算", () => {
  assert.equal(oldFrameScale("act_whale_wave_0"), 1);
  assert.equal(oldFrameScale("act_gpt_hover_0"), 1);
  assert.equal(oldFrameScale("act_gpt_cast_0"), 0.58);
  assert.equal(oldFrameScale("gpt_boss_idle"), 0.58);
  assert.equal(oldFrameScale("whale_big_idle"), 0.6);
});

test("图集文件的尺寸和坐标匹配", () => {
  const sizes = {
    "characters-hd.webp": (file) => [file.readUIntLE(24, 3) + 1, file.readUIntLE(27, 3) + 1],
    "characters-hd.png": (file) => [file.readUInt32BE(16), file.readUInt32BE(20)],
  };
  const present = Object.keys(sizes).filter((name) => existsSync(local(name)));
  assert.ok(present.length > 0, "WebP 和 PNG 图集至少要留一个");
  for (const name of present) {
    assert.deepEqual(sizes[name](readFileSync(local(name))), [ATLAS_WIDTH, ATLAS_HEIGHT], name);
  }
});
