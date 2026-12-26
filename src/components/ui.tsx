import type { ReactNode } from 'react'
import { funnelLayers, ruleCodes, sourceFile, type Track } from '../data/content'

// 平滑滚动（尊重减少动态偏好），用于页内锚点，规避 HashRouter 的 # 冲突
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
}

export function Section({
  id,
  children,
  className = '',
  flush = false,
}: {
  id?: string
  children: ReactNode
  className?: string
  flush?: boolean
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 ${flush ? '' : 'border-t hairline py-14 sm:py-20'} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  )
}

export function SectionHeading({ index, title, note }: { index?: string; title: string; note?: string }) {
  return (
    <div className="mb-8 sm:mb-10">
      <div className="flex items-baseline gap-3">
        {index && <span className="codeface text-sm text-seal">{index}</span>}
        <h2 className="text-2xl font-semibold tracking-tight text-paper sm:text-3xl">{title}</h2>
      </div>
      {note && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mute">{note}</p>}
    </div>
  )
}

export function PathChip({
  children,
  path,
}: {
  children: ReactNode
  path?: string
}) {
  const className =
    'codeface inline-block max-w-full rounded border border-line bg-code-bg px-1.5 py-0.5 text-[11px] leading-tight text-code-text break-all [overflow-wrap:anywhere]'
  if (!path) {
    return <code className={className}>{children}</code>
  }
  return (
    <a
      className={`${className} transition-colors hover:border-seal/60 hover:text-seal`}
      href={sourceFile(path)}
      target="_blank"
      rel="noreferrer"
      title={`查看固定源码 SHA 中的 ${path}`}
    >
      {children}
      <span aria-hidden="true" className="ml-1 text-faint">
        ↗
      </span>
    </a>
  )
}

const trackLabel: Record<Track, string> = {
  ai: 'AI / LLM',
  fullstack: '全栈',
  both: 'AI + 全栈',
}

export function TrackBadge({ track }: { track: Track }) {
  const cls = track === 'ai' ? 'teal-stamp' : track === 'fullstack' ? 'amber-stamp' : 'seal-stamp'
  return <span className={`inline-block rounded px-2 py-0.5 text-[11px] ${cls}`}>{trackLabel[track]}</span>
}

export function CodeBlock({ file, code }: { file: string; code: string }) {
  return (
    <div className="codeblock mt-4 overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-4 py-2">
        <span className="codeface text-xs text-faint">{file}</span>
      </div>
      <pre className="overflow-x-auto px-4 py-3 text-[12.5px] leading-relaxed text-code-text">
        <code className="codeface">{code}</code>
      </pre>
    </div>
  )
}

// 截图尚未就位时的占位框：明确标注「待补」与目标文件路径，不假装成品
export function PlaceholderFrame({ file, title }: { file: string; title: string }) {
  return (
    <div className="flex aspect-video flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-line bg-panel/50 p-4 text-center">
      <span className="text-sm text-mute">{title}</span>
      <span className="codeface text-[11px] text-faint">待补截图 · {file}</span>
    </div>
  )
}

// 三层覆盖漏斗：宽度逐层收窄，缺口语义随层标注
export function Funnel() {
  const widths = ['w-full', 'w-[82%]', 'w-[64%]']
  return (
    <div className="dossier p-6 sm:p-8">
      <div className="flex flex-col items-center gap-2">
        {funnelLayers.map((l, i) => (
          <div key={l.en} className={`${widths[i]} rounded-sm border border-line bg-panel-2 px-4 py-3`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-teal" />
                <span className="text-sm font-medium text-paper">{l.layer}</span>
                <span className="codeface text-[11px] text-faint">{l.en}</span>
              </div>
              <span className="text-xs text-mute">缺口：{l.gap}</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-mute">{l.meaning}</p>
          </div>
        ))}
      </div>
      <p className="mt-5 text-xs leading-relaxed text-faint">
        三层逐层收窄、全部确定性可复算；任一层未通过都会在 report.json 的 coverage_summary 留下具名缺口，而不是只给一个总分。
      </p>
    </div>
  )
}

export function RuleCodeTable() {
  return (
    <div className="dossier overflow-hidden">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-line text-faint">
            <th className="px-4 py-3 font-normal">规则码</th>
            <th className="px-4 py-3 font-normal">判定内容（零模型调用）</th>
          </tr>
        </thead>
        <tbody>
          {ruleCodes.map((r) => (
            <tr key={r.code} className="border-b border-line-soft last:border-0">
              <td className="codeface whitespace-nowrap px-4 py-3 text-[12.5px] text-seal">{r.code}</td>
              <td className="px-4 py-3 text-mute">{r.meaning}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
