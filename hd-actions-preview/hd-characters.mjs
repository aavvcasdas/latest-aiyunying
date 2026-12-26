/**
 * 高清角色绘制模块。
 *
 * 不依赖任何库，浏览器和 Node 的 Canvas 2D 上下文都能用。
 *
 * 坐标约定：
 *   x, y  脚底站立点，单位是画布像素，y 向下
 *   unit  每个角色单位对应多少像素。想让站姿高 H 像素，传 H / height(角色)
 */

/**
 * @param data   hd-characters.json 的内容
 * @param image  载入好的 characters-hd.webp 或 characters-hd.png
 */
export function createHdCharacters(data, image) {
  const { pose, cells, frames } = data;

  function draw(ctx, frame, x, y, unit) {
    const [cellName, moveX, moveY, scaleX, scaleY, rotation, flip] = frame;
    const [sx, sy, sw, sh, unitsPerPixel, offsetX, offsetY] = cells[cellName];
    const width = sw * unitsPerPixel * unit;
    const height = sh * unitsPerPixel * unit;

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.translate(x + moveX * unit, y - moveY * unit);
    ctx.rotate(-rotation);
    ctx.scale((flip ? -1 : 1) * scaleX, scaleY);
    ctx.drawImage(
      image,
      sx,
      sy,
      sw,
      sh,
      offsetX * unit - width / 2,
      -offsetY * unit - height,
      width,
      height,
    );
    ctx.restore();
  }

  return {
    /** 图集里有没有这一帧。没有的（比如豆包）继续走旧的绘制代码。 */
    has(frameName) {
      return Object.hasOwn(frames, frameName);
    },

    /** 某个角色的全部姿势名。 */
    poses(character) {
      return pose[character] ?? [];
    },

    /** 站姿高度，单位与 unit 对应。 */
    height(character) {
      return cells[`${character}.idle`][8];
    },

    /** 画一个动作帧，例如 "act_whale_wave_0"。 */
    drawFrame(ctx, frameName, x, y, unit) {
      if (!Object.hasOwn(frames, frameName)) {
        throw new Error(`高清图集里没有这一帧：${frameName}`);
      }
      draw(ctx, frames[frameName], x, y, unit);
    },

    /** 定格在一个姿势上，例如 ("whale", "wave")。 */
    drawPose(ctx, character, poseName, x, y, unit) {
      const cellName = `${character}.${poseName}`;
      if (!Object.hasOwn(cells, cellName)) {
        throw new Error(`高清图集里没有这个姿势：${cellName}`);
      }
      draw(ctx, [cellName, 0, 0, 1, 1, 0, 0], x, y, unit);
    },
  };
}

/**
 * 旧图集里有些帧画得更大，不能和其他帧用同一个倍数。
 * 返回 1 个旧图像素相当于多少角色单位。
 *
 * 旧代码按倍数 k 画旧图时，传 unit = k / oldFrameScale(帧名)，身高就和原来一致。
 */
export function oldFrameScale(frameName) {
  if (frameName.startsWith("whale_big_")) return 0.6;

  const isBoss =
    frameName.startsWith("gpt_boss_") ||
    (frameName.startsWith("act_gpt_") && !frameName.startsWith("act_gpt_hover_"));
  return isBoss ? 0.58 : 1;
}
