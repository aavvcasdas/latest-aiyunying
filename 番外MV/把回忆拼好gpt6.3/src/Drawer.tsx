import { useEffect, useRef } from 'react'
import { Clapperboard, ListMusic, MousePointerClick, Puzzle, Sparkles, Waves, X } from 'lucide-react'
import { chapters, timecode } from './film/chapters'
import { lyrics } from './film/score'

const panels = {
  interact: { icon: MousePointerClick, title: '互动说明' },
  chapters: { icon: Clapperboard, title: '章节' },
  lyrics: { icon: ListMusic, title: '歌词' },
}
export type Panel = keyof typeof panels
type Props = {
  panel: Panel
  index: number
  chapter: number
  jump: (t: number) => void
  close: () => void
  captions: boolean
  toggleCaptions?: () => void
  interactive: boolean
  toggleInteraction: () => void
}

function Switch({ on, toggle, text }: { on: boolean; toggle: () => void; text: string }) {
  return (
    <button onClick={toggle} className="switch flex items-center justify-between" role="switch" aria-checked={on}>
      {text}
      <span className="relative">
        <i />
      </span>
    </button>
  )
}

export function Drawer(props: Props) {
  const { panel, chapter, index, jump, close } = props
  const dialog = useRef<HTMLDialogElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const locked = useRef(0)
  const { icon: Icon, title } = panels[panel]
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  const active = panel === 'lyrics' ? index : chapter
  useEffect(() => {
    if (locked.current > performance.now()) return
    const el = list.current?.querySelector('[aria-current=true]')
    el?.scrollIntoView({ block: 'center', behavior: panel === 'lyrics' ? 'smooth' : 'instant' })
  }, [active, panel])
  const allowScroll = () => {
    locked.current = performance.now() + 5500
  }

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onCancel={close}
      onClick={e => {
        if (e.target === dialog.current) close()
      }}
    >
      <section className="drawer flex flex-col">
        <div className="drawer-heading flex items-center justify-between">
          <h2 className="flex items-center gap-3">
            <Icon size={23} />
            {title}
          </h2>
          <button onClick={close} className="ctrl" aria-label="关闭">
            <X />
          </button>
        </div>
        {panel === 'interact' && (
          <div className="guide overflow-y-auto">
            <section>
              <Puzzle />
              <div>
                <h3>收集拼图</h3>
                <p>点按或拖动封面上的拼图，松手让它飞进本鲸的饭碗里。</p>
              </div>
            </section>
            <section>
              <Sparkles />
              <div>
                <h3>打个招呼</h3>
                <p>点一点本鲸或小克。两个人同框时，会把星光传给对方。点到笨鱼，它会跳一下。</p>
              </div>
            </section>
            <section>
              <Waves />
              <div>
                <h3>触碰风景</h3>
                <p>轻点风车、摩天轮、电车、雨伞、钟面、琴键或灯塔，看看它们的变化。也可以点出涟漪、烟花和气泡。</p>
              </div>
            </section>
            <Switch on={props.interactive} toggle={props.toggleInteraction} text="画面互动" />
            <div className="shortcuts">
              <kbd>空格</kbd> 播放 / 暂停 <kbd>&larr; &rarr;</kbd> 快退 / 快进 5 秒
            </div>
          </div>
        )}
        {panel === 'lyrics' && props.toggleCaptions && (
          <Switch on={props.captions} toggle={props.toggleCaptions} text="显示字幕" />
        )}
        {panel !== 'interact' && (
          <div
            ref={list}
            className={`choices min-h-0 overflow-y-auto ${panel}`}
            onWheel={allowScroll}
            onTouchStart={allowScroll}
          >
            {panel === 'lyrics'
              ? lyrics.map((cue, i) => (
                  <button key={cue.start} aria-current={i === index} onClick={() => jump(cue.start)}>
                    {cue.text}
                  </button>
                ))
              : chapters.map((cue, i) => (
                  <button key={cue.at} aria-current={i === chapter} onClick={() => jump(cue.at)}>
                    <span className="chapter-index">{String(i + 1).padStart(2, '0')}</span>
                    <span>{cue.title}</span>
                    <time>{timecode(cue.at)}</time>
                  </button>
                ))}
          </div>
        )}
      </section>
    </dialog>
  )
}
