import { useNavigate } from 'react-router-dom'
import {
  hero,
  profile,
  differentiators,
  stackGroups,
  honestNumbers,
  ruleCodes,
} from '../data/content'
import { Container, Section, SectionHeading } from '../components/ui'

function Hero() {
  const navigate = useNavigate()
  return (
    <div className="border-b hairline">
      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div>
          <p className="text-sm text-mute">{hero.subtitle}</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-paper sm:text-5xl">
            {hero.projectName}
          </h1>
          <p className="manifesto mt-6 max-w-xl text-xl leading-relaxed text-paper/90 sm:text-2xl">
            {hero.manifesto}
          </p>
          <p className="mt-6 max-w-2xl border-l-2 border-amber/70 pl-4 text-[15px] leading-relaxed text-mute">
            {hero.origin}
          </p>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-mute">{hero.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button
              onClick={() => navigate('/project')}
              className="rounded-md bg-seal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-seal-soft"
            >
              查看项目详解
            </button>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-line px-5 py-2.5 text-sm text-paper transition-colors hover:border-seal hover:text-seal"
            >
              GitHub 仓库
            </a>
          </div>
        </div>

        {/* 审计信号母题：真实规则码，作为系统可信度主张的可视化预告 */}
        <aside className="dossier self-start p-5">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <span className="text-sm font-medium text-paper">确定性规则检查</span>
            <span className="seal-stamp rounded px-2 py-0.5 text-[11px]">零模型调用</span>
          </div>
          <ul className="mt-3 space-y-2.5">
            {ruleCodes.slice(0, 4).map((r) => (
              <li key={r.code} className="flex flex-col gap-0.5">
                <span className="codeface text-[12px] text-seal">{r.code}</span>
                <span className="text-xs leading-relaxed text-mute">{r.meaning}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-faint">
            规则结果与 LLM 语义评分分通道写入 report.json，风险不被模型自评掩盖。
          </p>
        </aside>
      </Container>
    </div>
  )
}

function Differentiators() {
  const navigate = useNavigate()
  return (
    <Section id="differentiators">
      <SectionHeading title="三个差异化支点" note="和「只会调 API 的 LLM Demo」拉开距离的地方。" />
      <div>
        {differentiators.map((d, i) => (
          <button
            key={d.title}
            onClick={() => navigate('/project', { state: { anchor: d.anchor } })}
            className="group flex w-full flex-col gap-2 border-b border-line-soft py-6 text-left transition-colors first:border-t hover:bg-panel/40 sm:flex-row sm:items-baseline sm:gap-8 sm:px-2"
          >
            <span className="codeface w-10 shrink-0 text-sm text-faint">0{i + 1}</span>
            <div className="flex-1">
              <h3 className="text-lg font-medium text-paper group-hover:text-seal">{d.title}</h3>
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-mute">{d.body}</p>
            </div>
          </button>
        ))}
      </div>
    </Section>
  )
}

function Stack() {
  return (
    <Section id="stack">
      <SectionHeading title="技术栈" note="按能力域分组，覆盖 AI/LLM、后端、前端桌面与工程化。" />
      <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {stackGroups.map((g) => (
          <div key={g.group} className="bg-panel p-5">
            <h3 className="text-sm font-medium text-teal">{g.group}</h3>
            <ul className="mt-3 space-y-2">
              {g.items.map((item) => (
                <li key={item} className="text-[13px] leading-relaxed text-mute">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Numbers() {
  return (
    <Section id="numbers">
      <SectionHeading title="可复算的工程数字" note="只列能在仓库里核对的口径；不写虚构的 QPS、用户量或准确率。" />
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
        {honestNumbers.map((n) => (
          <div key={n.label} className="bg-panel p-4">
            <div className="codeface text-2xl text-paper">{n.value}</div>
            <div className="mt-2 text-[13px] text-mute">{n.label}</div>
            <div className="mt-1 text-[11px] text-faint">{n.note}</div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Flagship() {
  const navigate = useNavigate()
  return (
    <Section id="flagship">
      <div className="dossier flex flex-col gap-5 p-7 sm:p-10">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-paper">旗舰项目 · 深度拆解</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-mute">
            从业务背景、架构、八个技术深度模块、ADR 选型取舍、四个踩坑故事，到质量评测与能力边界——每个技术论断都附源码文件锚点，可顺着任意一点追问到实现。
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => navigate('/project')}
            className="rounded-md border border-seal px-5 py-2.5 text-sm text-seal transition-colors hover:bg-seal hover:text-white"
          >
            进入项目详解
          </button>
        </div>
      </div>
    </Section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Differentiators />
      <Stack />
      <Numbers />
      <Flagship />
    </>
  )
}
