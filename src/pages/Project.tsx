import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  ASSET,
  hero,
  boundaries,
  screenshotShots,
  stores,
  techModules,
  adrs,
  warStories,
  qualityPillars,
  limitations,
  roadmap,
  codeMap,
  assets,
  sourceRepo,
  sourceRef,
  type Track,
  type Shot,
} from '../data/content'
import {
  Container,
  Section,
  SectionHeading,
  PathChip,
  TrackBadge,
  CodeBlock,
  PlaceholderFrame,
  Funnel,
  RuleCodeTable,
  scrollToId,
} from '../components/ui'
import { LayeredArchitecture, WorkflowDiagram } from '../components/Diagrams'

const toc = [
  { id: 'background', label: '背景与问题' },
  { id: 'boundaries', label: '定位与边界' },
  { id: 'demo', label: '效果演示' },
  { id: 'architecture', label: '系统架构' },
  { id: 'tech', label: '核心技术深度' },
  { id: 'adr', label: '选型与 ADR' },
  { id: 'stories', label: '踩坑与难点' },
  { id: 'quality', label: '质量与评测' },
  { id: 'limits', label: '局限与规划' },
  { id: 'codemap', label: '代码导航' },
]

type PathFilter = 'all' | Track
const pathButtons: { key: PathFilter; label: string }[] = [
  { key: 'all', label: '全部 9 个模块' },
  { key: 'ai', label: 'AI / LLM 阅读路径' },
  { key: 'fullstack', label: '全栈阅读路径' },
]

const statusToneClass: Record<string, string> = {
  main: 'text-teal',
  library: 'text-seal',
  unwired: 'text-amber',
  unmerged: 'text-faint',
}

function matchTrack(track: Track, filter: PathFilter) {
  if (filter === 'all') return true
  if (track === 'both') return true
  return track === filter
}

export default function Project() {
  const location = useLocation()
  const [path, setPath] = useState<PathFilter>('all')
  const [activeShot, setActiveShot] = useState<Shot | null>(null)
  const visibleModules = techModules.filter((m) => matchTrack(m.track, path))

  useEffect(() => {
    const anchor = (location.state as { anchor?: string } | null)?.anchor
    if (!anchor) return
    const timer = setTimeout(() => scrollToId(anchor), 120)
    return () => clearTimeout(timer)
  }, [location.state])

  // 灯箱：Esc 关闭，并锁定背景滚动
  useEffect(() => {
    if (!activeShot) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveShot(null)
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [activeShot])

  return (
    <div>
      {/* 页头 */}
      <div className="border-b hairline">
        <Container className="py-14 sm:py-20">
          <p className="text-sm text-mute">
            旗舰项目 · 源于科大讯飞标书编写业务经历的个人独立重构 · 合成演示数据
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            {hero.projectName}
          </h1>
          <p className="manifesto mt-5 max-w-2xl text-lg leading-relaxed text-paper/90">
            把解析、RAG、固定角色工作流、异步任务和可审计质量报告，做成可运行、可测试的闭环。
          </p>
        </Container>
      </div>

      <Container className="grid gap-10 py-14 lg:grid-cols-[minmax(0,1fr)_210px]">
        <div className="min-w-0">
          {/* ① 背景 */}
          <Section id="background" flush>
            <SectionHeading index="01" title="背景与问题" />
            <div className="space-y-4 text-[15px] leading-relaxed text-mute">
              <p className="border-l-2 border-amber/70 pl-4">
                {hero.origin}
              </p>
              <p>
                招投标有两条天然耗时的链路：一是<strong className="text-paper">读懂招标文件</strong>
                ，几十上百页 PDF 里要提取评分办法、资格条件与格式要求；二是
                <strong className="text-paper">撰写投标草稿</strong>，章节多、必须呼应评分点，人工极易漏项。
              </p>
              <p>
                直接让 LLM 生成会带来三类风险：编造不存在的引用、虚构公司信息、看似完整实则漏掉评分因素。因此项目目标从一开始就不是「能不能生成」，而是
                <strong className="text-paper">「生成结果能不能审计、风险能不能被看见」</strong>。
              </p>
            </div>
          </Section>

          {/* ② 边界 */}
          <Section id="boundaries">
            <SectionHeading index="02" title="定位与边界声明" note="先把不做什么讲清楚，是能力校准而非自曝其短。" />
            <div className="grid gap-4 sm:grid-cols-3">
              {boundaries.map((b) => (
                <div key={b.title} className="dossier p-5">
                  <h3 className="text-sm font-medium text-seal">{b.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-mute">{b.body}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* ③ 演示 */}
          <Section id="demo">
            <SectionHeading index="03" title="效果演示" note="静态截图 + 录屏 + 可交互架构图，零后端依赖，打开即看、不会现场翻车。" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {screenshotShots.map((s) => (
                <figure key={s.file} className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveShot(s)}
                    className="group overflow-hidden rounded-lg border border-line bg-panel/50 transition-colors hover:border-seal/60"
                    aria-label={`放大查看：${s.title}`}
                  >
                    <ShotTile file={s.file} title={s.title} />
                  </button>
                  <figcaption className="text-xs leading-relaxed text-faint">{s.caption}</figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <div className="dossier p-5">
                <h3 className="text-sm font-medium text-paper">2–3 分钟操作录屏</h3>
                <video
                  className="mt-3 w-full rounded-lg border border-line bg-black"
                  controls
                  preload="none"
                  poster={assets.videoPoster}
                  src={assets.video}
                >
                  你的浏览器不支持 video 标签，可直接下载
                  <a className="link-quiet" href={assets.video}>demo.mp4</a>。
                </video>
                <p className="mt-2 text-xs text-faint">点击播放；封面加载、视频按需拉取，不占用首屏流量。</p>
              </div>
              <div className="dossier flex flex-col p-5">
                <h3 className="text-sm font-medium text-paper">可交互架构档案</h3>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-mute">
                  复用项目内现成的单文件交互图，完整呈现架构总览、工作流与数据流，可独立打开浏览。
                </p>
                <a
                  href={assets.archHtml}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex w-fit rounded-md border border-seal px-4 py-2 text-sm text-seal transition-colors hover:bg-seal hover:text-white"
                >
                  打开架构交互图
                </a>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="mb-3 text-sm font-medium text-paper">可下载的合成样例产物（虚构数据，可公开）</h3>
              <div className="flex flex-wrap gap-2">
                {assets.downloads.map((d) => (
                  <a
                    key={d.href}
                    href={d.href}
                    className="rounded border border-line px-3 py-1.5 text-[13px] text-mute transition-colors hover:border-seal hover:text-seal"
                  >
                    {d.label}
                  </a>
                ))}
              </div>
            </div>
          </Section>

          {/* ④ 架构 */}
          <Section id="architecture">
            <SectionHeading
              index="04"
              title="系统架构"
              note="先看静态分层（组件与职责），再看运行时端到端流程（一份文档如何流过系统），最后是存储边界。"
            />

            <h3 className="mb-3 text-sm font-medium text-paper">分层架构：自上而下的请求与执行横截面</h3>
            <LayeredArchitecture />

            <h3 className="mb-3 mt-12 text-sm font-medium text-paper">端到端工作流：两条数据流</h3>
            <WorkflowDiagram />

            <h3 className="mb-3 mt-12 text-sm font-medium text-paper">四类存储职责严格分离，不能互相替代</h3>
            <div className="dossier overflow-hidden">
              <table className="w-full table-auto text-left text-sm">
                <tbody>
                  {stores.map((s) => (
                    <tr key={s.name} className="border-b border-line-soft last:border-0">
                      <td className="whitespace-nowrap px-4 py-3 font-medium text-teal">{s.name}</td>
                      <td className="px-4 py-3 text-mute">{s.role}</td>
                      <td className="hidden px-4 py-3 text-faint sm:table-cell">{s.notFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          {/* ⑤ 核心技术深度 */}
          <Section id="tech">
            <SectionHeading
              index="05"
              title="核心技术深度（九个模块）"
              note="每个模块按「问题 → 方案 → 代码锚点 → 边界」组织；可按目标岗位切换阅读路径。"
            />
            <div className="mb-8 flex flex-wrap gap-2">
              {pathButtons.map((b) => (
                <button
                  key={b.key}
                  onClick={() => setPath(b.key)}
                  className={`rounded-full border px-4 py-1.5 text-[13px] transition-colors ${
                    path === b.key
                      ? 'border-seal bg-seal/15 text-seal'
                      : 'border-line text-mute hover:border-seal/60 hover:text-paper'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>

            {/* 可信度工程的漏斗与规则表前置，作为皇冠模块的可视化 */}
            <div className="mb-8 grid gap-4 lg:grid-cols-2">
              <Funnel />
              <RuleCodeTable />
            </div>

            <div className="space-y-6">
              {visibleModules.map((m) => (
                <article key={m.id} id={m.id} className="dossier scroll-mt-24 p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="codeface text-sm text-faint">{m.index}</span>
                    <h3 className="text-lg font-medium text-paper">{m.title}</h3>
                    <TrackBadge track={m.track} />
                  </div>
                  <dl className="mt-4 space-y-3 text-[13.5px] leading-relaxed">
                    <div>
                      <dt className="font-medium text-paper">问题</dt>
                      <dd className="mt-1 text-mute">{m.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-paper">方案</dt>
                      <dd className="mt-1 text-mute">{m.approach}</dd>
                    </div>
                  </dl>
                  {m.statusLayers && (
                    <div className="mt-4 space-y-2.5">
                      {m.statusLayers.map((layer) => (
                        <section
                          key={layer.title}
                          className="rounded border border-line bg-panel/40 p-3.5"
                        >
                          <h4 className={`text-xs font-medium ${statusToneClass[layer.tone] ?? 'text-mute'}`}>
                            {layer.title}
                          </h4>
                          <ul className="mt-2 space-y-1.5">
                            {layer.items.map((item) => (
                              <li
                                key={item}
                                className="flex gap-2 text-[12.5px] leading-relaxed text-mute"
                              >
                                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-current" />
                                <span className="min-w-0">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>
                  )}
                  {m.snippet && <CodeBlock file={m.snippet.file} code={m.snippet.code} />}
                  <div className="mt-4">
                    <span className="text-xs text-faint">代码锚点：</span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.anchors.map((anchor) => {
                        const a =
                          typeof anchor === 'string' ? { label: anchor, path: anchor } : anchor
                        return (
                          <PathChip key={`${a.label}-${a.path ?? 'plain'}`} path={a.path}>
                            {a.label}
                          </PathChip>
                        )
                      })}
                    </div>
                  </div>
                  <p className="mt-4 rounded border-l-2 border-amber/70 pl-3 text-[12.5px] leading-relaxed text-mute">
                    边界：{m.boundary}
                  </p>
                </article>
              ))}
            </div>
          </Section>

          {/* ⑥ ADR */}
          <Section id="adr">
            <SectionHeading index="06" title="技术选型与 ADR" note="展示取舍：选了什么、放弃了什么、什么条件下重新评估。" />
            <div className="space-y-4">
              {adrs.map((a) => (
                <div key={a.decision} className="dossier p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-medium text-paper">{a.decision}</h3>
                    <span className="teal-stamp rounded px-2 py-0.5 text-[12px]">{a.choice}</span>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-mute">{a.tradeoff}</p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-faint">重新评估条件：{a.reevaluate}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* ⑦ 踩坑 */}
          <Section id="stories">
            <SectionHeading index="07" title="踩坑与难点故事" note="按 STAR 组织，适合面试直接复述。" />
            <div className="space-y-4">
              {warStories.map((w) => (
                <details key={w.id} className="dossier group p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-paper [&::-webkit-details-marker]:hidden">
                    {w.title}
                    <span className="text-seal transition-transform group-open:rotate-45">＋</span>
                  </summary>
                  <div className="mt-4 grid gap-3 text-[13.5px] leading-relaxed sm:grid-cols-2">
                    <div><span className="text-faint">情境：</span><span className="text-mute">{w.situation}</span></div>
                    <div><span className="text-faint">任务：</span><span className="text-mute">{w.task}</span></div>
                    <div><span className="text-faint">行动：</span><span className="text-mute">{w.action}</span></div>
                    <div><span className="text-faint">结果：</span><span className="text-mute">{w.result}</span></div>
                  </div>
                </details>
              ))}
            </div>
          </Section>

          {/* ⑧ 质量 */}
          <Section id="quality">
            <SectionHeading index="08" title="质量保障与评测" note="回答「怎么证明它对」，而不是只展示 happy path。" />
            <div className="grid gap-4 sm:grid-cols-2">
              {qualityPillars.map((q) => (
                <div key={q.title} className="dossier p-6">
                  <h3 className="text-sm font-medium text-teal">{q.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-mute">{q.body}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* ⑨ 局限 */}
          <Section id="limits">
            <SectionHeading index="09" title="局限与下一步" />
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="mb-3 text-sm font-medium text-seal">当前局限（诚实清单）</h3>
                <ul className="space-y-2.5">
                  {limitations.map((l) => (
                    <li key={l} className="flex gap-2.5 text-[13.5px] leading-relaxed text-mute">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-seal" />
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-3 text-sm font-medium text-teal">下一步路线（引用项目 roadmap）</h3>
                <ol className="space-y-2.5">
                  {roadmap.map((r, i) => (
                    <li key={r} className="flex gap-3 text-[13.5px] leading-relaxed text-mute">
                      <span className="codeface text-faint">{String(i + 1).padStart(2, '0')}</span>
                      {r}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Section>

          {/* ⑩ 代码导航 */}
          <Section id="codemap">
            <SectionHeading index="10" title="代码导航" note="网站上的每个技术声明都能沿文件锚点回到实现。" />
            <div className="dossier overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-faint">
                    <th className="px-4 py-3 align-top font-normal">能力</th>
                    <th className="px-4 py-3 align-top font-normal">关键符号</th>
                    <th className="px-4 py-3 align-top font-normal">文件</th>
                  </tr>
                </thead>
                <tbody>
                  {codeMap.map((c) => (
                    <tr key={`${c.capability}-${c.path}`} className="border-b border-line-soft last:border-0">
                      <td className="px-4 py-3 align-top text-paper">{c.capability}</td>
                      <td className="codeface break-words px-4 py-3 align-top text-[12px] leading-relaxed text-mute [overflow-wrap:anywhere]">{c.symbol}</td>
                      <td className="px-4 py-3 align-top text-[12px]">
                        <PathChip path={c.path}>{c.path}</PathChip>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-faint">
              文件级链接均指向源码固定基线
              <a
                className="codeface mx-1 text-teal underline-offset-2 hover:underline"
                href={`${sourceRepo}/tree/${sourceRef}`}
                target="_blank"
                rel="noreferrer"
              >
                {sourceRef.slice(0, 12)}
              </a>
              ；第一阶段不拼接 #Lxx-Lyy 行号，避免代码演进后行号漂移。
            </p>
          </Section>
        </div>

        {/* 右侧锚点目录 */}
        <aside className="hidden lg:block">
          <nav className="sticky top-24 space-y-1 border-l border-line pl-4">
            {toc.map((t) => (
              <button
                key={t.id}
                onClick={() => scrollToId(t.id)}
                className="block w-full py-1.5 text-left text-[13px] text-mute transition-colors hover:text-seal"
              >
                {t.label}
              </button>
            ))}
          </nav>
        </aside>
      </Container>

      {activeShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/85 p-4 sm:p-10"
          onClick={() => setActiveShot(null)}
        >
          <button
            type="button"
            onClick={() => setActiveShot(null)}
            aria-label="关闭"
            className="absolute right-5 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-xl text-white/75 hover:border-seal hover:text-seal"
          >
            ×
          </button>
          <figure className="max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={ASSET + activeShot.file}
              alt={activeShot.title}
              className="max-h-[80vh] w-auto rounded-lg border border-white/15"
            />
            <figcaption className="mt-3 text-center text-sm text-white/70">
              <span className="text-white/95">{activeShot.title}</span>
              <span className="mx-2 text-white/40">·</span>
              {activeShot.caption}
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  )
}

// 单张截图：加载失败时回退到占位框，避免裂图
function ShotTile({ file, title }: { file: string; title: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <PlaceholderFrame file={file} title={title} />
  return (
    <img
      src={ASSET + file}
      alt={title}
      loading="lazy"
      onError={() => setFailed(true)}
      className="aspect-video w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
    />
  )
}
