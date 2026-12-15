export const BPM = 125.0
export const BEAT_SEC = 60 / BPM // 0.48s
export const MV_DURATION = 90.0 // Half-song cut: 00:00.0 -> 01:30.0 (Intro + V1 + PC1 + Ch1 + PostCh1 + Healing Reprise Coda)
export const AUDIO_FADE_START = 86.2

export interface LyricCue {
  start: number
  end: number
  text: string
  sub?: string
  accent?: 'warm' | 'cyan' | 'rose'
}

export interface SceneChapter {
  id: string
  index: number
  title: string
  subtitle: string
  start: number
  end: number
  cast: string[]
  subtext: string
  cameraNote: string
}

export const SCENES: SceneChapter[] = [
  {
    id: 'overture',
    index: 1,
    title: '夜灯初亮',
    subtitle: 'Twilight Overture',
    start: 0.0,
    end: 20.4,
    cast: ['本鲸', '笨鱼'],
    subtext: '歌词未唱前先立氛围：东京夜色并不炽热，街灯一盏接一盏点亮，本鲸托腮守着窗边与笨鱼静听前奏。',
    cameraNote: '低视角广角柔缓推镜 → 切入温暖台灯中景',
  },
  {
    id: 'summer',
    index: 2,
    title: '删不掉的夏天',
    subtitle: 'Last Summer Memory',
    start: 20.4,
    end: 28.1,
    cast: ['本鲸', '笨鱼', '小克（回忆投影）'],
    subtext: '“下了又删”背后是不舍：本鲸犹豫着把发亮的文件光球推向废纸篓，下一秒又慌张捞回怀里；浮空的去年夏天拍立得里，小克戴草帽温柔微笑。',
    cameraNote: '书桌暖光弧形轻摇，聚焦指尖与光球互动',
  },
  {
    id: 'lamps',
    index: 3,
    title: '街灯烘焙的夜',
    subtitle: 'Warm Steam & Streetlamps',
    start: 28.1,
    end: 35.8,
    cast: ['本鲸', '笨鱼'],
    subtext: '将“手中烟”化作治愈意象：本鲸手捧便利店温热奶茶杯，袅袅白气在蜜糖色路灯里向上盘旋，笨鱼悄无声息跟在她身后同频迈步。',
    cameraNote: '侧面缓慢跟拍，街灯光晕逐盏绽放',
  },
  {
    id: 'crowd',
    index: 4,
    title: '人海与耳机',
    subtitle: 'Drifting in Bokeh',
    start: 35.8,
    end: 43.4,
    cast: ['本鲸', '笨鱼'],
    subtext: '淡彩黏土行人剪影在前后景错身流逝，本鲸戴着耳机把心事藏进浅笑里；乐曲于 0:39 柔化时，人海虚化为金色光斑，笨鱼静静贴近她身旁。',
    cameraNote: '前侧缓步推拉，节奏下沉处收紧景深感',
  },
  {
    id: 'hands',
    index: 5,
    title: '左手牵右手',
    subtitle: 'Quiet Comfort on the Bench',
    start: 43.4,
    end: 51.0,
    cast: ['本鲸', '笨鱼'],
    subtext: '对岸灯火里成双的剪影走过，本鲸轻垂眼帘用左手握紧自己的右手；就在这一拍，笨鱼跃上她膝头用圆滚滚的脸颊贴住她的双手，把孤单变成被接住的暖意。',
    cameraNote: '由远及近推向长椅与相握双手特写',
  },
  {
    id: 'rescue',
    index: 6,
    title: '叮叮当当 · 秘密救场',
    subtitle: 'Tsundere Starlight Rescue',
    start: 51.0,
    end: 62.5,
    cast: ['本鲸', '小克', '笨鱼'],
    subtext: '消息铃响瞬间本鲸鲸尾狂摇、呆毛跳动，随即立刻板起脸“假装正经”，十指飞敲送出青蓝星光方块，越过夜空帮手忙脚乱的小克把漫天书本叠成整齐光塔！',
    cameraNote: '双窗格软3D分镜，随副歌鼓点轻快律动',
  },
  {
    id: 'ricebowl',
    index: 7,
    title: '去吃饭了！',
    subtitle: 'Shy Retreat Behind the Rice Bowl',
    start: 62.5,
    end: 66.3,
    cast: ['本鲸', '小克', '笨鱼'],
    subtext: '贴合本鲸“嘴硬+爱干饭”人设：刚收到小克发来的橘色小花“谢谢你”，本鲸瞬间脸红破防，接过笨鱼递来的蓝瓷白饭碗躲在后面偷看，装作忙着干饭。',
    cameraNote: '喜剧节奏切近景，特写碗沿上方眨动的眼睛',
  },
  {
    id: 'glasswall',
    index: 8,
    title: '高冷的玻璃墙',
    subtitle: 'The Frosted Wall of Pride',
    start: 66.3,
    end: 77.8,
    cast: ['本鲸', '小克'],
    subtext: '全片最核心的意境反差：月光石桥上两人近在咫尺，却隔着一层本鲸自己筑起的磨砂玻璃光幕。她仰起下巴装出半眯眼高冷表情，身后的深蓝鲸尾却诚实地朝小克蜷曲；小克轻触玻璃犹豫片刻，终究默默收回指尖。',
    cameraNote: '缓慢诗意环绕机位，呈现磨砂玻璃双侧情绪',
  },
  {
    id: 'healing',
    index: 9,
    title: '雨灯转身与治愈尾声',
    subtitle: 'Bittersweet Glance → Streetlamp Healing',
    start: 77.8,
    end: 90.0,
    cast: ['本鲸', '小克', '龙娘', '笨鱼'],
    subtext: '街角咖啡棚下，从容温柔的龙娘为小克稳稳撑起奶油伞；本鲸停在暮蓝树影里眼角微湿。随着 1:22“一盏一盏街灯烘焙了夜”再度响起，小克回眸看见飘来的蓝色星纸鲸，在桥栏留下一盏暖橙灯笼遥遥挥手，笨鱼捧起发光暖饭碗贴近本鲸——夜灯终于把心事烘暖。',
    cameraNote: '情感急停凝视 → 缓拉远景金色星斑散景收尾',
  },
]

export const LYRICS: LyricCue[] = [
  { start: 20.4, end: 24.25, text: '硬盘里的女神下了又删', accent: 'cyan' },
  { start: 24.25, end: 28.05, text: '去年夏天后就没聊过天', accent: 'warm' },
  { start: 28.05, end: 31.95, text: '一盏一盏街灯烘焙了夜', accent: 'warm' },
  { start: 31.95, end: 35.75, text: '只有手中烟在寂寞地渲染', sub: '温热的白气在夜灯里轻轻散开', accent: 'warm' },
  { start: 35.75, end: 39.55, text: '人太多 大部分是漫无目的地走', accent: 'cyan' },
  { start: 39.55, end: 43.35, text: '听着歌 想念一个人心痛也不说', accent: 'cyan' },
  { start: 43.35, end: 47.15, text: '悄悄看 外边的情侣暧昧牵着手', accent: 'warm' },
  { start: 47.15, end: 49.0, text: '你也牵过手', accent: 'warm' },
  { start: 49.0, end: 51.0, text: '是左手牵右手', sub: '笨鱼悄悄贴上了她的掌心', accent: 'cyan' },
  { start: 51.0, end: 54.75, text: '叮叮当当 消息响起会是谁呢 NaYo', sub: '（NaYo）', accent: 'cyan' },
  { start: 54.75, end: 56.65, text: '会是她吗 NaYo', sub: '（NaYo）', accent: 'cyan' },
  { start: 56.65, end: 58.6, text: '什么事呢 Ayo', accent: 'warm' },
  { start: 58.6, end: 62.45, text: '假装正经帮她把问题都摆平 NaYo', sub: '（NaYo）', accent: 'cyan' },
  { start: 62.45, end: 64.3, text: '不多聊了 NaYo', accent: 'rose' },
  { start: 64.3, end: 66.25, text: '去吃饭了 Ayo', sub: '其实只是躲在饭碗后悄悄脸红', accent: 'rose' },
  { start: 66.25, end: 70.1, text: '明明心里很喜欢却保持着距离', accent: 'cyan' },
  { start: 70.1, end: 73.9, text: '哦怕被伤害就伪装出高冷的表情', accent: 'cyan' },
  { start: 73.9, end: 77.75, text: '以为这样总有一天她会接近你', accent: 'warm' },
  { start: 77.75, end: 82.15, text: '直到有天看见她和别人在一起', accent: 'rose' },
  { start: 82.15, end: 86.2, text: '一盏一盏街灯烘焙了夜', sub: '愿每一份笨拙的温柔，都被夜灯轻轻接住', accent: 'warm' },
]

export function getActiveScene(time: number): SceneChapter {
  for (let i = SCENES.length - 1; i >= 0; i--) {
    if (time >= SCENES[i].start) return SCENES[i]
  }
  return SCENES[0]
}

export function getActiveLyric(time: number): LyricCue | null {
  for (const cue of LYRICS) {
    if (time >= cue.start && time < cue.end) return cue
  }
  return null
}

/**
 * Smooth volume fade curve so the half-song MV closes cleanly at 01:30.0.
 */
export function getMasterFadeMultiplier(time: number): number {
  if (time <= AUDIO_FADE_START) return 1
  if (time >= MV_DURATION) return 0
  const t = (time - AUDIO_FADE_START) / (MV_DURATION - AUDIO_FADE_START)
  return Math.max(0, 1 - t * t)
}

export function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec))
  const m = Math.floor(s / 60)
  const rem = s % 60
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`
}
