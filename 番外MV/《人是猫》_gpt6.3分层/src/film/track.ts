import { beat } from './ink'

export const duration = 132.7717
export const choruses = [0.28, 0.28 + 96 * beat, 0.28 + 260 * beat]
export const lines = [0, 1.22, 2.26, 3.88, 6.49, 7.68, 8.71, 10.34, 12.3]
type Cue = [start: number, words: string, translation?: string, reading?: string]
const chorus = (n: number): Cue[] => {
  const time = (i: number) => choruses[n] + lines[i]
  return [
    [time(0), '人は猫', '人是猫', 'hito wa neko'],
    [time(1), 'dala-da-da-da'],
    [time(2), 'Pico bala-ba-ba-ba'],
    [time(3), 'Bibo bala-ba-ba-ba'],
    [time(4), ...(n === 2 ? ['本当にそう', '是真的', 'hontou ni sou'] as const : ['絶対にそう', '肯定是这样', 'zettai ni so'] as const)],
    [time(5), 'ny-ny-nya-nya-nya'],
    [time(6), n === 0 ? 'Dido bala-ba-ba-ba' : 'Dido ba-ra-ba-ba-ba'],
    [time(7), 'nino na-ra-na-na-na'],
    [time(8), ''],
  ]
}

const evidence = (offset: number): Cue[] => [
  [26.62 + offset, '这独来独往的身影'],
  [29.68 + offset, '和那目中无人的神情'],
  [33.12 + offset, '这无法无天的行径'],
  [36.02 + offset, '似曾相识'],
]

const cues: Cue[] = [
  ...chorus(0),
  [13.62, '叮咚'], [14.37, '叮咚（叮叮咚咚）'], [15.02, '收到总部命令'],
  [17.17, '前往蓝星'], [18.28, '调查人类习性'],
  [20.06, '惺忪'], [20.9, '惺忪（惺惺忪忪）'], [21.48, '困倦还未清零'],
  [23.04, '困倦还未清零（哈～）'], [23.66, '披上伪装'], [24.72, '开始秘密潜行'],
  ...evidence(0), [37.58, '难道说……'], [38.65, '哦！'],
  ...chorus(1),
  [52.2, '人は猫', '人是猫', 'hito wa neko'], [54.23, ''],
  [58.62, '絶対にそう', '肯定是这样', 'zettai ni so'], [60.92, ''],
  [65.14, '说白了'], [65.72, '泡面'], [66.49, '辣条'], [67.18, '充电线'],
  [67.96, '它们本质上就是'], [69.04, '罐头'], [69.73, '猫条'], [70.35, '毛线球'],
  [71.38, '无论说得多上流'], [72.48, '猫咪就是喜欢'],
  [73.27, '装模作样'], [73.92, '大模大样'], [74.5, '装得像模像样'],
  [75.28, '觉得我们多高尚'], [76.07, '它们多低档'], [76.78, '到头来还不是'], [77.59, '一模一样'],
  ...evidence(128 * beat), [90.02, ''],
  ...chorus(2),
  [118.67, '人は猫～', '人是猫', 'hito wa neko'],
  [125.14, '絶対にそう～', '肯定是这样', 'zettai ni so'], [130.35, ''],
]

export function lyricAt(t: number) {
  for (let i = cues.length - 1; i >= 0; i--) if (t >= cues[i][0]) return cues[i]
  return cues[0]
}