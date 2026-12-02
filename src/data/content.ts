// 全站内容数据中心：页面只负责渲染，所有文案与锚点集中在此维护。
// 截图、录屏等素材仍是占位，上线前按 docs/截图录屏拍摄清单.md 补齐。

export const ASSET = import.meta.env.BASE_URL + 'assets/'

// 匿名身份：全站只用 GitHub handle 代称，不出现真名、简历或可识别个人信息。
// displayHandle 是页面显示的短代称，githubHandle/githubUrl 指向真实账号；邮箱用不含真名的求职邮箱。
export const profile = {
  displayHandle: 'chenjson',
  githubHandle: 'chenjson59-jpg',
  githubUrl: 'https://github.com/chenjson59-jpg/portfolio',
  email: 'chenjson02507@163.com',
  roles: ['AI 应用 / LLM 工程师', '全栈开发'],
  tagline: '把 LLM 能力装进确定性的工程约束里。',
}

// 工作经历（关于页）：只登记公司 / 部门 / 岗位 / 时间与职责，不含公司官网链接或个人联系方式。

export interface WorkExperience {
  company: string
  department?: string
  role: string
  period: string
  bullets: string[]
}

export const workExperiences: WorkExperience[] = [
  {
    company: '科大讯飞',
    role: '工作流编排工程师',
    period: '2026.09 - 2026.11',
    bullets: [
      '参与招投标智能编写应用的需求梳理和 MVP 开发，明确单文件标书、补遗/更正公告等场景的输入输出、严肃生成约束和功能边界。',
      '参与 PDF 解析、LLM 结构化抽取、向量入库、章节规划、正文生成、语义评审、有限修订和 Word 导出，掌握 RAG 应用从数据到生成的完整链路。',
      '使用预定义函数节点组织多角色 LLM 工作流，并通过 Prompt 约束、引用规则、占位符和风险报告降低模型虚构、乱引用和自动决策风险。',
      '配合 FastAPI、Celery、Redis 处理长任务异步执行、状态查询和章节并发，跟进非法 JSON、输出截断、检索为空、修订次数失效等问题。',
    ],
  },
  {
    company: '数浪科技有限公司',
    department: '电子商务/AI效能部',
    role: 'IT技术支持',
    period: '2025.07 - 2025.12',
    bullets: [
      '使用 Coze 搭建 Pinterest 内容运营工作流，串联选题、配文、图片生成和定时发布节点，完成流程配置、调试和问题排查。',
      '参与 Shopify 独立站基础配置，并根据业务反馈调整提示词和工作流节点，积累 AIGC 工具在真实运营场景中的落地经验。',
    ],
  },
]

// 首页 -----------------------------------------------------------------------

export const hero = {
  projectName: '招标文件智能编写系统',
  subtitle: '多角色 LLM 工作流 · 可审计的 RAG · 完整工程闭环',
  manifesto:
    '我不假设模型可靠，而是让不可验证的内容显式暴露——让 LLM 负责语义生成，让确定性工程负责约束与审计。',
  origin:
    '这个项目缘起于我在科大讯飞接触标书编写系统的工程经历。受真实业务场景启发，我基于公开技术与通用领域理解，从零独立重构了这个学习版：它不是任何公司的线上系统，也未复用原雇主的代码、文档、客户数据或内部模板。受个人开发体量所限，它在数据规模、工程复杂度与生成效果上都与真实生产系统有明显差距，定位是一个能完整运行、能被深入追问的求职演示作品。',
  intro:
    '系统把招标 PDF 解析成章节树，按章抽取评分因素与格式要求并写入向量库，再由 Planner / Writer / Reviewer / Reviser 固定角色工作流生成标书草稿、Word 与质量自检报告。我关注的重点不是「能不能生成」，而是「生成结果能不能审计」。',
}

export interface Differentiator {
  title: string
  body: string
  anchor: string
}

export const differentiators: Differentiator[] = [
  {
    title: '可审计的 RAG 与质量报告',
    body: '计划 / 正文 / 证据三层覆盖漏斗逐层暴露缺口；引用越界、报价禁令、事实口径冲突由零模型调用的确定性规则判定，与 LLM 语义评分分通道呈现。',
    anchor: 'trust',
  },
  {
    title: '不夸大的多角色编排',
    body: 'Planner / Writer / Reviewer / Reviser 是职责固定的函数节点，章节并发来自标准库线程池，而非运行时自主决策的 Agent。明确说明为什么此刻不需要 LangGraph。',
    anchor: 'workflow',
  },
  {
    title: '能跑的工程闭环，不是一段 Prompt',
    body: 'FastAPI + Celery/Redis 异步任务、取消重试与 trace、幂等向量入库、章节产物一致性、React/Electron 工作台、离线评测与 CI，全部可实际运行与测试。',
    anchor: 'async',
  },
]

export interface StackGroup {
  group: string
  items: string[]
}

export const stackGroups: StackGroup[] = [
  {
    group: 'AI / LLM',
    items: [
      'RAG：Chroma + 火山方舟 Embedding',
      '章节级 map-reduce 结构化抽取',
      '多角色 Plan-and-Execute 工作流',
      '确定性规则校验与事实表',
      '离线 Golden Data 效果评测',
    ],
  },
  {
    group: '后端',
    items: [
      'Python 3.12',
      'FastAPI · Pydantic',
      'Celery + Redis（含 local 降级后端）',
      'SQLAlchemy（SQLite / Postgres）',
      'httpx · OpenAI SDK',
    ],
  },
  {
    group: '前端 / 桌面',
    items: [
      'React 19 + TypeScript',
      'Vite · Tailwind CSS',
      'Electron（隔离 / IPC 白名单 / Origin 校验）',
      'Vitest + Testing Library',
    ],
  },
  {
    group: '工程化',
    items: [
      'uv · ruff · pytest',
      'GitHub Actions CI',
      'TDD 任务卡（红灯先行）',
      'ADR 架构决策记录',
      'Docker（Redis）· tmux 单机部署',
    ],
  },
]

export interface HonestNumber {
  value: string
  label: string
  note: string
}

// 只放可复算的数字；不放虚构 QPS / 用户数 / 准确率
export const honestNumbers: HonestNumber[] = [
  { value: '≈1.02 万', label: '行 Python（src + api）', note: 'wc -l 可复算' },
  { value: '≈4900', label: '行 TypeScript / TSX', note: '前端工作台' },
  { value: '126', label: '次 Git 提交', note: '约一个月迭代周期' },
  { value: '36', label: '个后端测试文件', note: '含端到端离线用例' },
  { value: '24', label: '张 TDD 任务卡', note: 'docs/specs 可查' },
  { value: '≈30', label: '个 REST 接口', note: '统一任务视图与状态码' },
]

// 旗舰项目深度页 -------------------------------------------------------------

export const boundaries = [
  {
    title: '多角色工作流，不是自主 Agent',
    body: '四个角色是预定义流程里的固定函数节点，章节扇出来自 ThreadPoolExecutor；当前没有运行时自主选工具或动态路由，也没有使用 LangGraph。',
  },
  {
    title: '可审计草稿，不是可直接投标的成品',
    body: '报价、资质、人员、业绩与关键事实必须人工核对；系统生成结构化占位而非自动决策，定位始终是「草稿 + 风险提示」。',
  },
  {
    title: '个人独立重构 + 合成演示数据',
    body: '缘起于在科大讯飞接触标书编写系统的经历，由个人从零独立重构，未复用任何公司代码、文档、客户数据或内部模板；演示招标文件、公司名、人员与金额均为代码生成的虚构数据，不编造团队人数、QPS、用户量或准确率，效果与真实生产系统差距明显。',
  },
]

// 截图清单（对应拍摄清单 docs/截图录屏拍摄清单.md）
export interface Shot {
  file: string
  title: string
  caption: string
}

export const screenshotShots: Shot[] = [
  { file: 'screenshots/01-upload.png', title: '上传与解析', caption: '拖拽 PDF，选择解析方式与抽取/入库开关，异步返回 202 并展示阶段日志。' },
  { file: 'screenshots/02-library.png', title: '文档库', caption: '按 doc_id 归档，标注抽取核对状态，可直接发起编写。' },
  { file: 'screenshots/03-extraction.png', title: '抽取结果人工校正', caption: '评分因素 / 资格条件 / 格式条目三张表，未溯源字段单独提示。' },
  { file: 'screenshots/04-write-config.png', title: '编写任务配置', caption: '7 个低敏资料字段、修订次数与评分阈值，提交前做成本确认。' },
  { file: 'screenshots/05-progress.png', title: '多任务进度', caption: '全局任务栏区分排队/运行，1.5s 轮询、在途锁防重入，切页不丢任务。' },
  { file: 'screenshots/06-result-coverage.png', title: '覆盖报告（重点）', caption: '三层覆盖漏斗、章节得分、规则错误 hover、检索降级红色提示。' },
  { file: 'screenshots/07-section-rework.png', title: '章节返工', caption: '单章编辑、锁定/解锁、单独重写，批量重写跳过锁定章节。' },
  { file: 'screenshots/08-placeholder.png', title: '占位符工作台', caption: '一个标记一个输入，一次替换全套产物且只重建一次，高敏信息不入库。' },
  { file: 'screenshots/09-word-export.png', title: 'Word 导出', caption: '封面 + 自动目录域 + 页眉页码，目录在 Word 打开时更新域生成。' },
]

export interface Store {
  name: string
  role: string
  notFor: string
}

export const stores: Store[] = [
  { name: '文件系统', role: '正文与报告的主存储（upload/、bids/）', notFor: '不承担相似度检索' },
  { name: 'Chroma', role: '只做向量相似度检索，章节/页码/doc_id 元数据', notFor: '不替代正文存储' },
  { name: 'Redis', role: 'Celery broker / result backend 与任务标记', notFor: '不是永久历史，结果 24h 过期' },
  { name: '数据库', role: '可查询的任务历史与投标人资料', notFor: '不可用时主流程可降级继续' },
]

// 分层架构图（术语对齐 docs/architecture.md「系统分层总览」）
export interface ArchLayer {
  index: string
  name: string
  tech: string
  items: string[]
  down?: string
  async?: boolean
  pairs?: { name: string; tech: string; items: string[] }[]
}

export const archLayers: ArchLayer[] = [
  {
    index: 'L1',
    name: '桌面工作台',
    tech: 'Electron + React 19',
    items: ['上传解析', '文档库', '编写标书', '历史产物'],
    down: 'HTTP /api：提交任务 · 轮询 · 预览 · 下载　｜　IPC：经白名单打开文件 / 定位目录',
  },
  {
    index: 'L2',
    name: '接口服务',
    tech: 'FastAPI · Pydantic',
    items: ['校验', '落盘', '入队', '查询', '资料库', '产物'],
    down: '提交即 202 + job_id，长任务不阻塞请求',
    async: true,
  },
  {
    index: 'L3',
    name: 'Redis（双箱）',
    tech: 'broker + result backend',
    items: [],
    pairs: [
      { name: '任务队列', tech: 'Celery broker', items: ['接收入队'] },
      { name: '结果与进度', tech: 'result backend', items: ['轮询读结果', '24h 过期'] },
    ],
    down: 'Worker 消费队列；local 后端用进程内线程池替代，复用同一套 run_*_task 逻辑',
  },
  {
    index: 'L4',
    name: '后台执行器',
    tech: 'Celery Worker（Windows solo 池）',
    items: ['解析 → 抽取 → 索引', '策划 → 分章节 → 汇总'],
    down: '读写产物、向量片段与任务历史',
  },
  {
    index: 'L5',
    name: '存储层',
    tech: '文件 · Chroma · Redis · DB',
    items: [
      '文件 upload/（files · parsed · images · bids）',
      'Chroma 向量片段',
      'Redis 任务态',
      'DB 历史 · 投标人资料',
    ],
  },
]

// 端到端工作流（对齐 architecture.md 数据流 5.1 / 5.2）
export type FlowNode =
  | { kind: 'node'; label: string; sub?: string }
  | { kind: 'async'; label: string }
  | { kind: 'loop'; title: string; steps: string[]; note: string }

export interface WorkflowPhase {
  id: string
  title: string
  subtitle: string
  flow: FlowNode[]
}

export const workflowPhases: WorkflowPhase[] = [
  {
    id: 'ingest',
    title: '文档接入流',
    subtitle: '上传 → 解析 → 结构化抽取 → 向量入库',
    flow: [
      { kind: 'node', label: '选择 PDF', sub: '前端校验扩展名 / 大小' },
      { kind: 'node', label: 'POST /api/parse', sub: 'extract=true & ingest=true' },
      { kind: 'node', label: '接口处理', sub: '保存源文件 · 计算 doc_id · 入队' },
      { kind: 'async', label: '202 job_id' },
      { kind: 'node', label: '解析', sub: 'content.md / manifest.json' },
      { kind: 'node', label: '结构化抽取', sub: 'extraction.json' },
      { kind: 'node', label: '向量入库', sub: 'Chroma 章节片段' },
      { kind: 'node', label: '轮询与展示', sub: 'GET /api/jobs/{job_id}' },
    ],
  },
  {
    id: 'write',
    title: '投标编写流',
    subtitle: '抽取结果 → 多角色工作流 → 可审计草稿与报告',
    flow: [
      { kind: 'node', label: '选已抽取文档', sub: '资料 + 修订/阈值参数' },
      { kind: 'node', label: 'POST /api/bids', sub: '校验 extraction.json 存在' },
      { kind: 'async', label: '202 job_id' },
      { kind: 'node', label: 'Planner', sub: '章节计划并映射评分因素' },
      {
        kind: 'loop',
        title: '章节级并发 · ThreadPoolExecutor（N 章并行）',
        steps: ['检索原文', 'Writer 写作', 'Reviewer 评审', '低分才 Reviser 修订'],
        note: '修订稿只有评审分不下降才保留；无检索结果时禁止新增引用，避免越改越偏。',
      },
      { kind: 'node', label: '汇总', sub: '合并 Markdown → 导出 Word → 生成报告' },
      { kind: 'node', label: '产物', sub: 'bid.md / bid.docx / report.json' },
      { kind: 'node', label: '覆盖报告', sub: '轮询展示 → 预览 / 下载 / 章节返工' },
    ],
  },
]

export type Track = 'ai' | 'fullstack' | 'both'

export interface TechModule {
  id: string
  index: string
  track: Track
  title: string
  problem: string
  approach: string
  anchors: string[]
  snippet?: { file: string; code: string }
  boundary: string
}

export const techModules: TechModule[] = [
  {
    id: 'parsing',
    index: '01',
    track: 'both',
    title: 'PDF 解析与章节树',
    problem: '目标招标文件前 7 页是目录，正则识别标题会被目录行污染，字体元数据也大量损坏。',
    approach:
      '以 PDF 书签作为唯一可靠的章节骨架；MinerU 云端解析为主、PyMuPDF 本地兜底，builder 把两条路径归一成同种 ParsedDocument。MinerU 单文件限 200 页，超限按页均衡分片，合并时用 page_idx 加分片页偏移还原原始页码。',
    anchors: ['src/parsing/toc.py', 'splitter.py', 'mineru_client.py', 'local_parser.py', 'builder.py'],
    boundary: '无书签 PDF 只能按页分块、无法恢复章节层级；矢量线框为主的图纸/清单本地解析几乎取不到正文。',
  },
  {
    id: 'extraction',
    index: '02',
    track: 'ai',
    title: '章节级 map-reduce 结构化抽取',
    problem: '上百页文档无法整体塞进上下文，且要覆盖评分因素、资格条件、格式条目等不同结构。',
    approach:
      '按章切分控制上下文并做提示词重点路由；单章超长递归细分，输出被截断时二分重试；每个单元结果缓存到 extraction_parts，中断可续跑。未通过原文核对的字段写入 ungrounded_fields，不悄悄放过。',
    anchors: ['src/extraction/extractor.py', 'schema.py', 'prompts.py'],
    boundary: '抽取属于机械任务，关闭推理模型思考后评分表样本约 59s→15s（仅代表该样本，不外推为通用提速）。',
  },
  {
    id: 'rag',
    index: '03',
    track: 'ai',
    title: '幂等 RAG 入库与检索降级',
    problem: '同一文档重跑会重复嵌入、产生旧块残留；检索故障若静默继续，正文会出现无依据引用。',
    approach:
      '章节感知分块后按 content_sha256 跳过未变块，先 upsert 变更块、再删除同 doc_id 失效块；删文档级联清两个集合的向量，故障返回 503 且保留文件。检索异常置 degraded=True 并透传到报告与 UI。',
    anchors: ['src/vectorstore/ingest.py', 'retrieval.py', 'chunking.py', 'embedding.py'],
    snippet: {
      file: 'src/vectorstore/ingest.py',
      code: `# 先 upsert 变更片段（触发嵌入）
for batch in batched(changed, UPSERT_BATCH):
    collection.upsert(ids=..., documents=..., metadatas=...)

# 再清理不再存在的旧片段，避免孤儿向量
stale = [cid for cid in existing_ids if cid not in new_ids]
if stale:
    collection.delete(ids=stale)`,
    },
    boundary: '幂等保证针对单机单客户端场景；不夸大为任意分布式并发下都天然幂等，多实例应换独立向量服务。',
  },
  {
    id: 'workflow',
    index: '04',
    track: 'ai',
    title: '多角色编写工作流与章节并发',
    problem: '章节之间相互独立但每章都要走检索、写作、评审、修订，串行太慢且难以控制质量。',
    approach:
      'Planner 先产出章节计划并映射评分因素；run_write_pipeline 先为各章检索，再用 ThreadPoolExecutor 扇出 section_agent，主线程 as_completed 汇总进度。单章内低分才修订、次数有上限，只有评审分不下降的修订稿才保留。',
    anchors: ['src/bid_writer/graph.py', 'agents.py', 'prompts.py', 'schema.py'],
    snippet: {
      file: 'src/bid_writer/graph.py',
      code: `with ThreadPoolExecutor(max_workers=workers) as pool:
    futures = {
        pool.submit(section_agent, plan, tender, profile,
                    retrieved[plan.id], min_score=options.min_score,
                    max_revisions=options.max_revisions, caller=caller,
                    schema=schema, ledger=ledger): plan
        for plan in plans
    }
    for future in as_completed(futures):
        draft = future.result()        # 写→评→有限修订的单章闭环
        drafts.append(draft)
drafts.sort(key=lambda d: d.plan.order)`,
    },
    boundary: '三种章节策略 generate / llm_fill / placeholder 各有边界；重写按章并发仍是已知缺口，长产物批量重写当前串行。',
  },
  {
    id: 'trust',
    index: '05',
    track: 'ai',
    title: '可信度工程：三层覆盖 + 确定性规则（皇冠）',
    problem: '模型自评不可尽信，引用可能越界、可能写禁止的报价、关键事实口径可能漂移。',
    approach:
      '把「安排了 / 写到了 / 有证据」拆成计划、正文、证据三层覆盖，确定性可复算；5 类规则码零模型调用，与 Reviewer 语义评分分通道写入 report。写作前从抽取结果确定性构建全局事实表，正文口径冲突标 FACT_MISMATCH；资料缺失只生成【待填写】占位，外发资料收敛到 7 个白名单字段。',
    anchors: ['src/bid_writer/coverage.py', 'rules.py', 'facts.py', 'profile_schema.py', 'src/db/profile_sanitize.py'],
    snippet: {
      file: 'src/bid_writer/rules.py',
      code: `if markers and not retrieved:
    errors.append({"code": CITE_EMPTY,
                   "message": "无检索结果却出现引用标记"})
# 引用编号越界 → CITE_OUT_OF_RANGE
# 片段 doc_id 不匹配 → CITE_DOC_MISMATCH
# 出现具体报价/让利 → QUOTE_FORBIDDEN
# 与事实表口径冲突 → FACT_MISMATCH（check_fact_consistency）`,
    },
    boundary: '正文层是词面匹配、证据层是规则信号，不宣称完整语义证明；规则用于显式暴露风险，任务成功不等于合规通过。',
  },
  {
    id: 'async',
    index: '06',
    track: 'fullstack',
    title: '异步任务、API 契约与可观测性',
    problem: '解析、嵌入、多章编写都是长任务，请求内执行会占连接、无法报进度，也难统一取消重试。',
    approach:
      'FastAPI 只做校验与分发，提交即 202 + job_id，统一轮询 GET /api/jobs/{id}；Celery/Redis 与 local 线程池两套后端复用同一套 run_*_task。job_id 经 ContextVar 贯穿流水线，写结构化 JSONL（start/stage_start/stage_done/end），提供 trace 与 metrics。',
    anchors: ['api/routes.py', 'api/dispatch.py', 'src/tasks.py', 'src/observability.py', 'docs/api-contract.md'],
    boundary: '取消只是不再接收结果，不保证中断已发出的模型调用；local 后端任务态重启即丢，不能与 Celery 持久性混为一谈。',
  },
  {
    id: 'frontend',
    index: '07',
    track: 'fullstack',
    title: 'React / Electron 工作台与多任务状态',
    problem: '长任务运行时用户要能切页、排队多个任务、回来还能看到进度，不能因组件卸载丢状态。',
    approach:
      '任务集合提升到 App 统一持有，单一 poller 1.5s 轮询并以在途锁防重入，终态停轮询但保留快照，页面只保存通道选择。Electron 保持 contextIsolation、禁用 nodeIntegration，IPC 仅放行 upload/ 内路径，下载走可信 Origin 白名单。',
    anchors: ['frontend/src/App.tsx', 'lib/task_state.ts', 'pages/*', 'electron/main.cjs', 'electron/trust.cjs'],
    boundary: 'jsdom 测不了真实像素与滚动落点，这部分以手动验证为准；共享 API_TOKEN 只挡低成本滥用，不是完整鉴权。',
  },
  {
    id: 'sections',
    index: '08',
    track: 'both',
    title: '章节产物一致性与返工',
    problem: '编辑、重写、锁定、补写都改章节，若各处各自落盘，bid.md / Word / 报告会互相矛盾。',
    approach:
      'sections/ 与 index.json 作为唯一事实源，任何改动后统一重建 bid.md、bid.docx、report.json、outline.json；锁定章节在批量重写时跳过，旧产物首次访问按 bid.md + outline 反推补齐。',
    anchors: ['src/bid_writer/sections.py', 'supplement.py', 'docx_export.py', 'assembly.py'],
    boundary: '章节编辑是纯文本替换，暂无富文本与版本回滚；每次保存覆盖 sections/ 内正文。',
  },
]

export interface Adr {
  decision: string
  choice: string
  tradeoff: string
  reevaluate: string
}

export const adrs: Adr[] = [
  {
    decision: '为什么不用 LangGraph',
    choice: '函数工作流 + ThreadPoolExecutor',
    tradeoff: '当前图固定（规划→分章写作→汇总），函数式更直接、依赖少、Fake caller 易离线测试；代价是状态迁移与恢复要自己实现。',
    reevaluate: '出现动态路由、checkpoint 暂停恢复或人工中断续跑时再评估图框架（ADR-004）。',
  },
  {
    decision: '为什么选 Chroma',
    choice: '嵌入式 PersistentClient',
    tradeoff: '单机小规模免独立向量服务、目录随项目走；不适合多实例高并发写入与超大规模。',
    reevaluate: '演进到多用户服务时换独立向量库，保持 doc_id/章节/页码元数据契约不变。',
  },
  {
    decision: '为什么应用不容器化',
    choice: '仅 Redis 进容器，应用跑宿主机双进程',
    tradeoff: '规避 Chroma 进程内单例的多进程写风险与本地卷锚定问题，部署更简单（ADR-014）。',
    reevaluate: '需要水平扩展或多环境一致性交付时，再做双进程拆分与卷治理。',
  },
  {
    decision: '为什么一期不接 Nginx',
    choice: 'FastAPI 单端口同时托管前端 dist 与 API',
    tradeoff: '单机部署少一层组件与故障点；代价是缺少独立网关层的限流/缓存能力（ADR-012）。',
    reevaluate: '出现多实例、TLS 终端或精细化流量治理需求时引入反向代理。',
  },
]

export interface WarStory {
  id: string
  title: string
  situation: string
  task: string
  action: string
  result: string
}

export const warStories: WarStory[] = [
  {
    id: 'empty-output',
    title: '推理预算导致的空输出',
    situation: '抽取任务偶发返回空内容，初看像提示词问题。',
    task: '在改 Prompt 之前先定位空输出的真实根因。',
    action: '联合检查 content、finish_reason 与 token 用量，发现思考链与正文共享 max_tokens，预算被思考耗尽。',
    result: '机械抽取默认关闭思考并给足输出预算，评分表样本约 59s→15s（仅该样本口径）。',
  },
  {
    id: 'chroma-concurrency',
    title: 'Chroma 嵌入式客户端并发报错',
    situation: '多章并发写作时出现客户端/租户错误。',
    task: '在不改单机架构前提下消除并发访问问题。',
    action: '进程内复用同一客户端、一轮编写共享一个 retriever、互斥锁串行查询。',
    result: '并发错误消失；明确边界为单机方案，多实例需独立向量服务。',
  },
  {
    id: 'idempotent-ingest',
    title: '重跑导致向量重复与旧块残留',
    situation: '文档反复入库后检索结果重复、删除后仍能搜到孤儿片段。',
    task: '让重复入库结果一致、删除不留残留。',
    action: '内容指纹跳过未变块 + 先增后删 + 同 doc_id 级联清理。',
    result: '重复入库结果稳定一致，删文档不再留下可检索的旧向量。',
  },
  {
    id: 'poller-reentry',
    title: '前端 poller 重入与快照交错',
    situation: '慢响应下轮询定时器可能在上一次请求未完成时再次进入，请求与快照交错。',
    task: '保证多任务状态在任意响应速度下都正确。',
    action: '在途锁 + 最新状态 ref，并用 fake timers / 可控 Promise 写回归测试。',
    result: '重入被消除；确立「停止请求 ≠ 删除任务」的终态语义，终态行留存供查看与显式关闭。',
  },
]

export const qualityPillars = [
  {
    title: '离线 Golden Data 评测',
    body: '合成中文招标样本（工程/货物/服务三类）+ 脚本化假模型夹具 + 人工核定期望产物，零网络零费用。抽取链算字段级 P/R/F1 与未溯源字段率；编写链 A/B 两臂冻结基线，对比单轮直写与评审修订闭环。',
  },
  {
    title: '分层自动化测试',
    body: '36 个后端测试文件覆盖书签树、分片、schema 容错、幂等入库、规则检查、章节返工与端到端链路；前端 Vitest + Testing Library 做纯函数与组件测试，jsdom 缺失 API 统一 mock 并登记。',
  },
  {
    title: 'TDD 任务卡与 CI',
    body: '24 张 T-xxx 任务卡红灯先行，Git 历史保留「红灯测试 → 实现」的提交轨迹；CI 跑 ruff、pytest、两个评测 runner 与前端 tsc + build。',
  },
  {
    title: '克制的指标声明',
    body: '未设覆盖率门禁就不安装覆盖率工具、不宣称覆盖率数字；真实模型效果评测不混入离线单元测试。能复算的才写，不能复算的不编。',
  },
]

export const limitations = [
  '矢量线框章节（图纸、工程量清单）本地解析几乎取不到正文，依赖 MinerU 版面能力且会标注不可用。',
  '无书签 PDF 只能按页分块，无法恢复章节层级。',
  '单一共享 API_TOKEN，无登录、多用户与权限隔离。',
  '章节编辑为纯文本替换，无富文本与版本回滚。',
  '重写按章并发缺失，长产物批量重写仍串行。',
]

export const roadmap = [
  'Alembic 迁移基线与数据库治理',
  '正式认证、多租户与项目级隔离',
  '提升正文/证据覆盖精度并保留人工确认',
  '章节版本、差异对比与回滚',
  '扩充真实版式评测样本',
]

export interface CodeMapEntry {
  capability: string
  symbol: string
  path: string
}

export const codeMap: CodeMapEntry[] = [
  { capability: '流水线总装', symbol: 'run_parse / run_extract / run_ingest / run_bid_writer', path: 'src/pipeline.py' },
  { capability: '任务后端', symbol: 'CeleryBackend / LocalBackend', path: 'api/dispatch.py' },
  { capability: '章节并发', symbol: 'run_write_pipeline', path: 'src/bid_writer/graph.py' },
  { capability: '单章写评修闭环', symbol: 'section_agent', path: 'src/bid_writer/agents.py' },
  { capability: '确定性规则', symbol: 'check_section_rules / check_fact_consistency', path: 'src/bid_writer/rules.py' },
  { capability: '三层覆盖', symbol: 'compute_evaluation_coverage', path: 'src/bid_writer/coverage.py' },
  { capability: '事实表', symbol: 'build_fact_ledger / FactLedger', path: 'src/bid_writer/facts.py' },
  { capability: '幂等入库', symbol: 'ingest_document / delete_document_vectors', path: 'src/vectorstore/ingest.py' },
  { capability: '结构化日志', symbol: 'JobTrace / job_scope / metrics', path: 'src/observability.py' },
  { capability: '前端任务态', symbol: 'decidePollOutcome / registerTrackedJob', path: 'frontend/src/lib/task_state.ts' },
]

export const funnelLayers = [
  {
    layer: '计划覆盖',
    en: 'plan',
    meaning: '评分因素是否被分配给了某个章节',
    gap: '因素没有任何章节承接',
  },
  {
    layer: '正文覆盖',
    en: 'body',
    meaning: '非占位章节正文是否实际出现该因素（剔除占位符后词面命中）',
    gap: '安排了章节但正文没有真正响应',
  },
  {
    layer: '证据覆盖',
    en: 'evidence',
    meaning: '是否有同 doc_id 检索片段 + 落在片段数范围内的合法引用',
    gap: '写了但拿不出原文依据',
  },
]

export const ruleCodes = [
  { code: 'CITE_EMPTY', meaning: '无检索结果却出现引用标记' },
  { code: 'CITE_OUT_OF_RANGE', meaning: '引用编号超出本轮提供的片段范围' },
  { code: 'CITE_DOC_MISMATCH', meaning: '检索片段不属于当前招标文档' },
  { code: 'QUOTE_FORBIDDEN', meaning: '正文出现被禁止的具体报价/让利/单价' },
  { code: 'FACT_MISMATCH', meaning: '与全局事实表口径冲突' },
]

export const assets = {
  archHtml: ASSET + 'architecture/标书系统-架构与工作流交互图.html',
  video: ASSET + 'video/demo.mp4',
  videoPoster: ASSET + 'video/poster.png',
  downloads: [
    { label: 'bid.md（合成投标样例）', href: ASSET + 'downloads/bid.md' },
    { label: 'outline.json（章节计划）', href: ASSET + 'downloads/outline.json' },
    { label: 'extraction.json（结构化抽取）', href: ASSET + 'downloads/extraction.json' },
  ],
}
