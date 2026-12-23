import { useEffect, useRef, useState } from 'react'
import { CHAPTERS, DURATION } from './film/base'
import {
  EXPORT_PRESETS,
  exportVideo,
  isWebCodecsAvailable,
  triggerDownload,
  type ExportPreset,
  type ExportProgress,
  type ExportResult,
} from './film/exporter'

type Props = {
  chapter: number
  defaultSubtitles: boolean
  onBusyChange: (busy: boolean) => void
  onClose: () => void
}

const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`

function fmtEta(sec: number | null) {
  if (sec === null || !Number.isFinite(sec)) return '计算剩余时间…'
  const s = Math.max(1, Math.ceil(sec))
  if (s < 60) return `剩余约 ${s} 秒`
  return `剩余约 ${Math.floor(s / 60)} 分 ${s % 60} 秒`
}

export default function ExportModal({ chapter, defaultSubtitles, onBusyChange, onClose }: Props) {
  const previewRef = useRef<HTMLCanvasElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const [preset, setPreset] = useState<ExportPreset>(EXPORT_PRESETS[1])
  const [scope, setScope] = useState<'full' | 'chapter'>('full')
  const [pickedChapter, setPickedChapter] = useState(chapter)
  const [subtitles, setSubtitles] = useState(defaultSubtitles)
  const [progress, setProgress] = useState<ExportProgress | null>(null)
  const [result, setResult] = useState<ExportResult | null>(null)
  const [err, setErr] = useState('')

  const running = !!progress && progress.phase !== 'done'
  const webCodecs = isWebCodecsAvailable()
  const ch = CHAPTERS[pickedChapter] ?? CHAPTERS[0]
  const chEnd = pickedChapter + 1 < CHAPTERS.length ? CHAPTERS[pickedChapter + 1].t : DURATION

  useEffect(() => {
    return () => {
      abortRef.current?.abort()
      onBusyChange(false)
    }
  }, [onBusyChange])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        abortRef.current?.abort()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [onClose])

  async function start() {
    setErr('')
    setResult(null)
    const ctrl = new AbortController()
    abortRef.current = ctrl
    onBusyChange(true)
    try {
      const startSec = scope === 'full' ? 0 : ch.t
      const endSec = scope === 'full' ? DURATION : chEnd
      const scopeTag = scope === 'full' ? undefined : `${String(pickedChapter + 1).padStart(2, '0')}-${ch.name}`
      const res = await exportVideo({
        preset,
        startSec,
        endSec,
        scopeTag,
        subtitles,
        signal: ctrl.signal,
        onProgress: p => {
          setProgress(p)
          if (p.preview && previewRef.current) {
            const ctx = previewRef.current.getContext('2d')
            ctx?.drawImage(p.preview, 0, 0, previewRef.current.width, previewRef.current.height)
          }
        },
      })
      setResult(res)
      triggerDownload(res.blob, res.filename)
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') {
        setProgress(null)
      } else {
        setErr(e instanceof Error ? e.message : '导出失败，请重试。')
        setProgress(null)
      }
    } finally {
      abortRef.current = null
      onBusyChange(false)
    }
  }

  function handleClose() {
    if (running) abortRef.current?.abort()
    onClose()
  }

  const phaseText =
    progress?.phase === 'preparing'
      ? '正在准备渲染舞台…'
      : progress?.phase === 'rendering'
        ? `正在逐帧渲染 (${progress.frame} / ${progress.total})`
        : progress?.phase === 'encoding-audio'
          ? '正在合成原曲音轨…'
          : progress?.phase === 'finalizing'
            ? '正在封装 MP4 文件…'
            : '导出完成，已自动开始下载'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050816]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-title"
      onClick={e => {
        if (e.target === e.currentTarget && !running) handleClose()
      }}
    >
      <div className="w-full max-w-[520px] max-h-[92dvh] overflow-y-auto rounded-2xl border border-[#ffe2b0]/20 bg-[#10163a]/95 p-5 text-white shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="export-title" className="text-lg font-semibold tracking-wide text-[#fff7e6]">
              导出 MP4 视频
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-white/65">
              在浏览器本地逐帧渲染 16:9 横屏画面并合成原曲音轨，无需上传；导出期间会暂停播放。
            </p>
          </div>
          <button
            type="button"
            className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white"
            aria-label="关闭"
            onClick={handleClose}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              <path d="M6 6l12 12M18 6l-12 12" />
            </svg>
          </button>
        </div>

        {!progress && !result && (
          <div className="mt-5 space-y-4">
            {!webCodecs && (
              <div className="rounded-xl border border-amber-300/25 bg-amber-400/10 px-3.5 py-2.5 text-xs leading-relaxed text-amber-100/90">
                当前环境不支持 WebCodecs 逐帧编码，将自动使用实时录制模式（可能保存为 WebM，建议在 Chrome / Edge / Safari 的 HTTPS 或 localhost 页面中导出 MP4）。
              </div>
            )}

            <div>
              <div className="mb-2 text-xs font-medium text-white/75">清晰度与帧率（16:9 横屏）</div>
              <div className="grid grid-cols-3 gap-2">
                {EXPORT_PRESETS.map(p => {
                  const active = p.id === preset.id
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPreset(p)}
                      className={`cursor-pointer rounded-xl border px-2.5 py-2.5 text-left transition ${
                        active
                          ? 'border-[#ffcf7a] bg-[#ffcf7a]/18 text-[#fff6e0]'
                          : 'border-white/12 bg-white/5 text-white/80 hover:border-white/25 hover:bg-white/10'
                      }`}
                    >
                      <div className="text-sm font-semibold">{p.label}</div>
                      <div className="mt-0.5 text-[11px] text-white/60">{p.hint}</div>
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-medium text-white/75">导出范围</div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setScope('full')}
                  className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left transition ${
                    scope === 'full'
                      ? 'border-[#ffcf7a] bg-[#ffcf7a]/18 text-[#fff6e0]'
                      : 'border-white/12 bg-white/5 text-white/80 hover:border-white/25 hover:bg-white/10'
                  }`}
                >
                  <div className="text-sm font-semibold">完整 MV</div>
                  <div className="mt-0.5 text-[11px] tabular-nums text-white/60">0:00 – {fmt(DURATION)}</div>
                </button>
                <button
                  type="button"
                  onClick={() => setScope('chapter')}
                  className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left transition ${
                    scope === 'chapter'
                      ? 'border-[#ffcf7a] bg-[#ffcf7a]/18 text-[#fff6e0]'
                      : 'border-white/12 bg-white/5 text-white/80 hover:border-white/25 hover:bg-white/10'
                  }`}
                >
                  <div className="text-sm font-semibold">单个章节</div>
                  <div className="mt-0.5 truncate text-[11px] tabular-nums text-white/60">
                    {fmt(ch.t)} – {fmt(chEnd)}（约 {Math.round(chEnd - ch.t)} 秒）
                  </div>
                </button>
              </div>
              {scope === 'chapter' && (
                <select
                  value={pickedChapter}
                  onChange={e => setPickedChapter(Number(e.target.value))}
                  aria-label="选择章节"
                  className="mt-2 w-full rounded-xl border border-white/15 bg-[#0b102c] px-3 py-2 text-xs text-white outline-none focus:border-[#ffcf7a]"
                >
                  {CHAPTERS.map((c, i) => {
                    const end = i + 1 < CHAPTERS.length ? CHAPTERS[i + 1].t : DURATION
                    return (
                      <option key={c.t} value={i}>
                        {String(i + 1).padStart(2, '0')} · {c.name}（{fmt(c.t)} – {fmt(end)}）
                      </option>
                    )
                  })}
                </select>
              )}
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 transition hover:bg-white/8">
              <div>
                <div className="text-sm text-white/90">烧录同步歌词字幕</div>
                <div className="text-[11px] text-white/55">勾选后将卡拉 OK 进度歌词一并写入视频画面</div>
              </div>
              <input
                type="checkbox"
                checked={subtitles}
                onChange={e => setSubtitles(e.target.checked)}
                className="h-4 w-4 accent-[#ffcf7a]"
              />
            </label>
          </div>
        )}

        {(progress || result) && (
          <div className="mt-5 space-y-3">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-[#070a18]">
              <canvas ref={previewRef} width={640} height={360} className="h-full w-full object-contain" />
              {running && (
                <span className="absolute right-2.5 top-2.5 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] tabular-nums text-[#ffe6bd] backdrop-blur-sm">
                  {preset.width}×{preset.height} · {preset.fps}fps
                </span>
              )}
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-white/90">
                {running ? (
                  <span className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-[#ffcf7a] border-t-transparent" />
                ) : (
                  <span className="inline-grid h-4 w-4 place-items-center rounded-full bg-emerald-400/90 text-[#0c2017]">
                    <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3.5 8.5l3 3 6-6.5" />
                    </svg>
                  </span>
                )}
                {phaseText}
              </span>
              <span className="font-medium tabular-nums text-[#ffe2b0]">{progress?.percent ?? 100}%</span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-white/12">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#ffe9b0] to-[#ffb86b] transition-[width] duration-150"
                style={{ width: `${progress?.percent ?? 100}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-3 text-[11px] text-white/55">
              <span className="shrink-0">{result?.codecLabel ?? progress?.codecLabel}</span>
              <span className="truncate tabular-nums" title={result ? result.filename : undefined}>
                {running && progress?.phase === 'rendering' && fmtEta(progress.etaSec)}
                {result && `${(result.blob.size / (1024 * 1024)).toFixed(2)} MB · ${result.filename}`}
              </span>
            </div>

            {result && !result.isMp4 && (
              <div className="rounded-xl border border-amber-300/25 bg-amber-400/10 px-3 py-2 text-xs text-amber-100/90">
                当前浏览器不支持直接封装 MP4，已自动保存为 WebM 格式。
              </div>
            )}
          </div>
        )}

        {err && (
          <div className="mt-4 rounded-xl border border-rose-400/35 bg-rose-500/15 px-3.5 py-2.5 text-xs leading-relaxed text-rose-100">
            {err}
          </div>
        )}

        <div className="mt-6 flex items-center justify-end gap-2.5">
          {running ? (
            <button
              type="button"
              onClick={() => abortRef.current?.abort()}
              className="cursor-pointer rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/20"
            >
              取消导出
            </button>
          ) : result ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setResult(null)
                  setProgress(null)
                  setErr('')
                }}
                className="cursor-pointer rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm text-white/85 transition hover:bg-white/16"
              >
                重新导出
              </button>
              <button
                type="button"
                onClick={() => triggerDownload(result.blob, result.filename)}
                className="cursor-pointer rounded-full border border-[#ffcf7a]/45 bg-[#ffcf7a]/18 px-4 py-2 text-sm font-medium text-[#ffe9b0] transition hover:bg-[#ffcf7a]/28"
              >
                再次下载
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="cursor-pointer rounded-full bg-gradient-to-b from-[#fff3d6] to-[#ffcf7a] px-5 py-2 text-sm font-semibold text-[#2a2f6b] shadow-[0_3px_0_#c98a3a] transition hover:brightness-105 active:translate-y-0.5"
              >
                完成
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleClose}
                className="cursor-pointer rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm text-white/85 transition hover:bg-white/16"
              >
                取消
              </button>
              <button
                type="button"
                onClick={start}
                className="cursor-pointer rounded-full bg-gradient-to-b from-[#fff3d6] to-[#ffcf7a] px-5 py-2 text-sm font-semibold text-[#2a2f6b] shadow-[0_3px_0_#c98a3a] transition hover:brightness-105 active:translate-y-0.5"
              >
                开始导出
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
