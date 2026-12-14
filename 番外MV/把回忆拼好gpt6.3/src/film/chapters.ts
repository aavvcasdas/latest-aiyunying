export const chapters = [
  { at: 0, title: '拼图原野' },
  { at: 14.1, title: '花丘与雨亭' },
  { at: 26.67, title: '露台与夏祭' },
  { at: 40.39, title: '昼夜钟楼' },
  { at: 54.94, title: '胶片与云琴' },
  { at: 68.58, title: '夕阳电车站' },
  { at: 84, title: '灯塔庭院' },
  { at: 96.568, title: '漂流灯河' },
  { at: 110.288, title: '沉没钟塔' },
  { at: 125.93, title: '海底拾忆' },
  { at: 139.54, title: '彩虹热气球' },
  { at: 152.81, title: '把回忆拼好给你' },
]

export function chapterAt(t: number) {
  const next = chapters.findIndex(c => c.at > t)
  return next < 0 ? chapters.length - 1 : Math.max(0, next - 1)
}

export function timecode(t: number) {
  return [Math.floor(t / 60), Math.floor(t % 60)].map(v => String(v).padStart(2, '0')).join(':')
}
