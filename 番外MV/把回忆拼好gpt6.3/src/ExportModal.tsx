import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Download, Film, Loader2, X } from 'lucide-react'
import { chapters, timecode } from './film/chapters'
import { duration } from './film/score'
import {
  EXPORT_PRESETS,
  exportVideo,
  triggerDownload,
  type ExportPreset,
  type ExportProgress,
  type ExportResult,
} from './film/exporter'

type Props = {
  chapter: number
  close: () => void
  onBusyChange: (busy: boolean) => void
}

function fmtEta(sec: number | null) {
  if (sec === null || !Number.isFinite(sec)) return '计算中…'
  const s = Math.max(0, Math.round(sec))
  return s >= 60 ? `约 ${Math.floor(s / 60)} 分 ${s % 60} 秒` : `约 ${s} 秒`
}

export function ExportModal({ chapter, close, onBusyChange }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const preview = useRef<HTMLCanvasElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const [preset, setPreset] = useState<ExportPreset>(EXPORT_PRESETS[1])
  const [scope, setScope] = useState<'full' | 'chapter'>('full')
  const [subtitles, setSubtitles] = useState(true)
  const [progress, setProgress] = useState<ExportProgress | null>(null)
  const [result, setResult] = useState<ExportResult | null>(null)
  const [err, setErr] = useState('')
  const running = !!progress && progress.phase !== 'done'

  const ch = chapters[chapter]
  const chEnd = chapter + 1 < chapters.length ? chapters[chapter + 1].at : duration

  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => {
      abortRef.current?.abort()
      onBusyChange(false)
      el.close()
    }
  }, [onBusyChange])

  async function start() {
    setErr('')
    setResult(null)
    const ctrl = new AbortController()
    abortRef.current = ctrl
    onBusyChange(true)
    try {
      const res = await exportVideo({
        preset,
        startSec: scope === 'full' ? 0 : ch.at,
        endSec: scope === 'full' ? duration : chEnd,
        subtitles,
        signal: ctrl.signal,
        onProgress: p => {
          setProgress(p)
          if (p.preview && preview.current) {
            const ctx = preview.current.getContext('2d')
            ctx?.drawImage(p.preview, 0, 0, preview.current.width, preview.current.height)
          }
        },
      })
      setResult(res)
      triggerDownload(res.blob, res.filename)
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') {
        setProgress(null)
      } else {
        setErr(e instanceof Error ? e.message : '导出失败，请重试')
        setProgress(null)
      }
    } finally {
      abortRef.current = null
      onBusyChange(false)
    }
  }

  function cancel() {
    abortRef.current?.abort()
  }

  function handleClose() {
    if (running) cancel()
    close()
  }

  const phaseText =
    progress?.phase === 'preparing'
      ? '正在准备渲染引擎…'
      : progress?.phase === 'rendering'
        ? `正在逐帧渲染 (${progress.frame} / ${progress.total})`
        : progress?.phase === 'encoding-audio'
          ? '正在合成完整音轨…'
          : progress?.phase === 'finalizing'
            ? '正在封装 MP4 文件…'
            : '导出完成！'

  return (
    <dialog
      ref={dialog}
      aria-label="导出 MP4"
      className="export-dialog"
      onCancel={e => {
        e.preventDefault()
        handleClose()
      }}
      onClick={e => {
        if (e.target === dialog.current && !running) handleClose()
      }}
    >
      <section className="export-card">
        <div className="drawer-heading flex items-center justify-between">
          <h2 className="flex items-center gap-2.5 text-xl font-semibold tracking-wider">
            <Film size={22} />
            导出 MP4 视频
          </h2>
          <button onClick={handleClose} className="ctrl" aria-label="关闭">
            <X />
          </button>
        </div>

        <p className="export-desc">在浏览器本地逐帧渲染 Three.js 画面并合成原曲音轨，不依赖网络，导出期间会自动暂停播放。</p>

        {!progress && !result && (
          <div className="export-options">
            <div className="opt-group">
              <label className="opt-label">清晰度与帧率</label>
              <div className="opt-grid">
                {EXPORT_PRESETS.map(p => (
                  <button
                    key={p.id}
                    type="button"
                    className={`opt-pill ${preset.id === p.id ? 'active' : ''}`}
                    onClick={() => setPreset(p)}
                  >
                    <strong>{p.label}</strong>
                    <span>{p.hint}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="opt-group">
              <label className="opt-label">导出范围</label>
              <div className="opt-grid two">
                <button
                  type="button"
                  className={`opt-pill ${scope === 'full' ? 'active' : ''}`}
                  onClick={() => setScope('full')}
                >
                  <strong>完整 MV</strong>
                  <span>00:00 – {timecode(duration)}</span>
                </button>
                <button
                  type="button"
                  className={`opt-pill ${scope === 'chapter' ? 'active' : ''}`}
                  onClick={() => setScope('chapter')}
                >
                  <strong>当前章节</strong>
                  <span>
                    {ch.title} ({timecode(chEnd - ch.at)})
                  </span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSubtitles(v => !v)}
              className="switch flex items-center justify-between"
              role="switch"
              aria-checked={subtitles}
            >
              烧录同步歌词字幕
              <span className="relative">
                <i />
              </span>
            </button>
          </div>
        )}

        {(progress || result) && (
          <div className="export-live">
            <canvas ref={preview} width={480} height={270} className="export-preview" />
            <div className="export-meta flex items-center justify-between">
              <span className="flex items-center gap-2">
                {running ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} className="text-emerald-300" />}
                {phaseText}
              </span>
              <span className="tabular-nums font-semibold">{progress?.percent ?? 100}%</span>
            </div>
            <div className="export-bar">
              <div style={{ width: `${progress?.percent ?? 100}%` }} />
            </div>
            <div className="export-sub flex items-center justify-between">
              <span>{result?.codecLabel ?? progress?.codecLabel}</span>
              {running && progress?.phase === 'rendering' && <span>剩余 {fmtEta(progress.etaSec)}</span>}
              {result && <span>{(result.blob.size / (1024 * 1024)).toFixed(1)} MB</span>}
            </div>
          </div>
        )}

        {err && (
          <div className="export-err" role="alert">
            {err}
          </div>
        )}

        <div className="export-actions flex items-center justify-end gap-3">
          {running ? (
            <button type="button" className="btn-ghost" onClick={cancel}>
              取消导出
            </button>
          ) : result ? (
            <>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  setResult(null)
                  setProgress(null)
                }}
              >
                再次设置
              </button>
              <button type="button" className="btn-primary" onClick={() => triggerDownload(result.blob, result.filename)}>
                <Download size={18} />
                重新下载
              </button>
            </>
          ) : (
            <>
              <button type="button" className="btn-ghost" onClick={handleClose}>
                关闭
              </button>
              <button type="button" className="btn-primary" onClick={start}>
                <Download size={18} />
                开始导出 MP4
              </button>
            </>
          )}
        </div>
      </section>
    </dialog>
  )
}
