export interface HdCharactersData {
  /** 角色 → 姿势名列表 */
  pose: Record<string, string[]>;
  /** 格子名 → 图集里的位置和定位值 */
  cells: Record<string, number[]>;
  /** 帧名 → 用哪个格子，以及位移、缩放、旋转、翻转 */
  frames: Record<string, (string | number)[]>;
}

export interface HdCharacters {
  has(frameName: string): boolean;
  poses(character: string): string[];
  height(character: string): number;
  drawFrame(
    ctx: CanvasRenderingContext2D,
    frameName: string,
    x: number,
    y: number,
    unit: number,
  ): void;
  drawPose(
    ctx: CanvasRenderingContext2D,
    character: string,
    poseName: string,
    x: number,
    y: number,
    unit: number,
  ): void;
}

export function createHdCharacters(
  data: HdCharactersData,
  image: CanvasImageSource,
): HdCharacters;

export function oldFrameScale(frameName: string): number;
