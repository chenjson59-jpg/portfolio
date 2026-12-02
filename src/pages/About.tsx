import { Container, SectionHeading } from '../components/ui'
import { profile, stackGroups, workExperiences } from '../data/content'

const principles = [
  {
    title: '让不可验证的内容显式暴露',
    body: '模型负责语义生成，确定性规则负责引用、报价与事实口径；宁可 fail-loud，也不让风险被流畅的文本掩盖。',
  },
  {
    title: '把 Demo 做成工程闭环',
    body: '异步任务、取消重试、可观测性、幂等、离线测试与 CI 一样不少，而不是只交付一段提示词。',
  },
  {
    title: '命名与实现严格对应',
    body: '不把函数调用包装成自主 Agent，不把规划说成已完成；能做什么、不能替代人工做什么，都讲清楚。',
  },
]

export default function About() {
  return (
    <div className="border-b hairline">
      <Container className="py-14 sm:py-20">
        <SectionHeading title="关于我" />
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-4 text-[15px] leading-relaxed text-mute">
            <p>
              我是 <span className="codeface text-paper">@{profile.displayHandle}</span>，求职方向是
              {profile.roles.join(' 与 ')}。{profile.tagline}
            </p>
            <p>
              这个独立项目由我一人承担全部环节：PDF 解析与结构化抽取、向量检索与幂等入库、多角色编写工作流、
              FastAPI 与异步任务后端、数据库、React/Electron 工作台，以及离线 Golden Data 评测与 CI。
              本站只展示作品与工程判断，不放置真名、简历或其他可识别个人身份的信息。
            </p>
            <p>
              我更关注把不确定的模型能力纳入确定性的工程约束：用 RAG 给生成提供依据，用规则与覆盖漏斗让结果可审计，用离线评测和任务卡 TDD 让每次改动可回归。
            </p>
          </div>
          <aside className="dossier h-fit p-6">
            <h3 className="text-sm font-medium text-teal">工作原则</h3>
            <ul className="mt-4 space-y-4">
              {principles.map((p) => (
                <li key={p.title}>
                  <div className="text-sm font-medium text-paper">{p.title}</div>
                  <div className="mt-1 text-[13px] leading-relaxed text-mute">{p.body}</div>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <div className="mt-14">
          <h3 className="mb-4 text-sm font-medium text-paper">工作经历</h3>
          <div className="dossier overflow-hidden">
            {workExperiences.map((job) => (
              <div key={job.company} className="border-b border-line-soft p-6 last:border-b-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <span className="text-[15px] font-medium text-paper">{job.company}</span>
                    {job.department && <span className="text-[13px] text-faint">{job.department}</span>}
                    <span className="text-[13px] font-medium text-teal">{job.role}</span>
                  </div>
                  <span className="codeface text-xs text-faint">{job.period}</span>
                </div>
                <ul className="mt-3 space-y-2">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5 text-[13.5px] leading-relaxed text-mute">
                      <span className="select-none pt-px text-[10px] leading-[1.9] text-teal" aria-hidden="true">◆</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <h3 className="mb-4 text-sm font-medium text-paper">技能分布</h3>
          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {stackGroups.map((g) => (
              <div key={g.group} className="bg-panel p-5">
                <div className="text-sm font-medium text-teal">{g.group}</div>
                <ul className="mt-3 space-y-1.5">
                  {g.items.map((item) => (
                    <li key={item} className="text-[13px] text-mute">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  )
}
