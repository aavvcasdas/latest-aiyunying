export const beat = 60 / 148;
export const DURATION = 132.77170068;
export const hooks = [0, 96 * beat, 260 * beat];
export const returns = [128 * beat, 292 * beat];

export type Line = [start: number, vocal: string, translation?: string, reading?: string];

function refrain(t: number, last = false, first = false): Line[] {
  return [
    [t + 0.25, '人は猫', '人是猫', 'hito wa neko'],
    [t + 1.69, 'dala-da-da-da'],
    [t + 2.69, 'Pico bala-ba-ba-ba'],
    [t + 4.3, 'Bibo bala-ba-ba-ba'],
    [t + 6.09, ''],
    last ? [t + 6.47, '本当にそう', '是真的', 'hontou ni sou'] : [t + 6.47, '絶対にそう', '肯定是这样', 'zettai ni so'],
    [t + 8.11, 'ny-ny-nya-nya-nya'],
    [t + 9.18, first ? 'Dido bala-ba-ba-ba' : 'Dido ba-ra-ba-ba-ba'],
    [t + 10.8, 'nino na-ra-na-na-na'],
    [t + 12.67, ''],
  ];
}

function observations(t: number): Line[] {
  return [
    [t, '这独来独往的身影'],
    [t + 3.22, '和那目中无人的神情'],
    [t + 6.48, '这无法无天的行径'],
    [t + 9.58, '似曾相识'],
  ];
}

// The WAV retains the entire call-and-response before the rap. The short
// version of the reference video cuts a few bars here and in the interlude.
export const lyrics: Line[] = [
  [0, ''],
  ...refrain(0, false, true),
  [13.23, '叮咚'],
  [14.38, '叮咚 （叮叮咚咚）'],
  [15.26, '收到总部命令'],
  [17.08, '前往蓝星'],
  [18.48, '调查人类习性'],
  [19.73, '惺忪'],
  [20.61, '惺忪 （惺惺忪忪）'],
  [21.74, '困倦还未清零'],
  [23.05, '哈～'],
  [23.72, '披上伪装'],
  [24.82, '开始秘密潜行'],
  ...observations(26.58),
  [37.37, '难道说……'],
  [38.57, '哦！'],
  [38.98, ''],
  ...refrain(hooks[1]),
  [52.28, '人は猫', '人是猫', 'hito wa neko'],
  [55.06, ''],
  [58.69, '絶対にそう', '肯定是这样', 'zettai ni so'],
  [61.51, ''],
  [65.14, '说白了'],
  [65.89, '泡面   辣条   充电线'],
  [68.22, '它们本质上就是'],
  [69.43, '罐头   猫条   毛线球'],
  [71.62, '无论说得多上流'],
  [72.76, '猫咪就是喜欢'],
  [73.66, '装模作样'],
  [74.25, '大模大样'],
  [74.97, '装得像模像样'],
  [75.81, '觉得我们多高尚'],
  [76.68, '它们多低档'],
  [77.51, '到头来还不是'],
  [78.35, '一模一样'],
  ...observations(79.14),
  [90.24, ''],
  ...refrain(hooks[2], true),
  [118.69, '人は猫～', '人是猫', 'hito wa neko'],
  [121.72, ''],
  [125.13, '絶対にそう～', '肯定是这样', 'zettai ni so'],
  [128.44, ''],
];

export function lineAt(t: number) {
  let index = 0;
  while (index + 1 < lyrics.length && lyrics[index + 1][0] <= t) index++;
  return lyrics[index];
}
