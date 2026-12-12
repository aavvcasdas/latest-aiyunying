export const DURATION = 5855232 / 44100
export const BPM = 148
export const beats = (t: number) => Math.max(0, (t - .043) * BPM / 60)
export const seconds = (b: number) => b === 0 ? 0 : .043 + b * 60 / BPM

export interface Lyric {
  at: number
  words: string
  kana?: string
  meaning?: string
}
function hook(at: number, last = false): Lyric[] {
  return [
    { at, words: '人は猫', kana: 'hito wa neko', meaning: '人是猫' },
    { at: at + 2.5, words: 'dala-da-da-da' },
    { at: at + 6.5, words: 'Pico bala-ba-ba-ba' },
    { at: at + 10.5, words: 'Bibo bala-ba-ba-ba' },
    last ? { at: at + 14.5, words: '本当にそう', kana: 'hontou ni sou', meaning: '是真的' }
      : { at: at + 14.5, words: '絶対にそう', kana: 'zettai ni so', meaning: '肯定是这样' },
    { at: at + 18.5, words: 'ny-ny-nya-nya-nya' },
    { at: at + 22.5, words: at === 0 ? 'Dido bala-ba-ba-ba' : 'Dido ba-ra-ba-ba-ba' },
    { at: at + 26.5, words: 'nino na-ra-na-na-na' },
    { at: at + 30.7, words: '' },
  ]
}
function observation(at: number): Lyric[] {
  return [
    { at, words: '这独来独往的身影' },
    { at: at + 8, words: '和那目中无人的神情' },
    { at: at + 16, words: '这无法无天的行径' },
    { at: at + 24, words: '似曾相识' },
  ]
}
function echoes(at: number, end = false): Lyric[] {
  const tail = end ? '~' : ''
  return [
    { at, words: `人は猫${tail}`, kana: `hito wa neko${tail}`, meaning: '人是猫' },
    { at: at + 10, words: '' },
    { at: at + 16, words: `絶対にそう${tail}`, kana: `zettai ni so${tail}`, meaning: '肯定是这样' },
    { at: at + 26, words: '' },
  ]
}

// In this recording the street refrain runs for eight bars, not four as in
// the reference edit. The final downbeat is also specific to this WAV.
export const lines: Lyric[] = [
  ...hook(0),
  { at: 32.55, words: '叮咚 （叮叮咚咚）' },
  { at: 37, words: '收到总部命令' },
  { at: 41.2, words: '前往蓝星' },
  { at: 43.55, words: '调查人类习性' },
  { at: 48.55, words: '惺忪 （惺惺忪忪）' },
  { at: 52.9, words: '困倦还未清零 （哈～）' },
  { at: 57, words: '披上伪装' },
  { at: 59.45, words: '开始秘密潜行' },
  ...observation(65),
  { at: 92.3, words: '难道说……' },
  { at: 94.6, words: '哦！' },
  ...hook(96),
  ...echoes(128),
  { at: 160, words: '说白了泡面 辣条 充电线' },
  { at: 167, words: '它们本质上就是' },
  { at: 169.75, words: '罐头 猫条 毛线球' },
  { at: 174, words: '无论说得多上流' },
  { at: 176.65, words: '猫咪就是喜欢' },
  { at: 179.1, words: '装模作样 大模大样' },
  { at: 182, words: '装得像模像样' },
  { at: 184.5, words: '觉得我们多高尚' },
  { at: 186.7, words: '它们多低档' },
  { at: 188.6, words: '到头来还不是一模一样' },
  ...observation(193),
  { at: 222, words: '' },
  ...hook(260, true),
  ...echoes(292, true),
]

export function lyricAt(b: number) {
  let i = lines.length - 1
  while (i > 0 && b < lines[i].at) i--
  return lines[i]
}