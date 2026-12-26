// 全站内容数据中心：页面只负责渲染，所有文案与锚点集中在此维护。
// 截图、录屏等素材仍是占位，上线前按 docs/截图录屏拍摄清单.md 补齐。

export const ASSET = import.meta.env.BASE_URL + 'assets/'

// 源码锚点固定到已核对的 main 基线；第一阶段只生成文件级链接，不拼接易漂移的行号。
export const sourceRepo = 'https://github.com/chenjson59-jpg/bid-writing-llm-workflow'
export const sourceRef = '6475ec008f177ad1b8e9ae67ffdf1881760e0d0c'

export function sourceFile(path: string): string {
  const normalized = path.trim().replace(/^\.?\//, '').replace(/^\/+/, '')
  return `${sourceRepo}/blob/${sourceRef}/${normalized}`
}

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

// 首页 -----------------------------------------------------------------------

export const hero = {
  projectName: '标书智能编写系统',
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
// 数字口径来自源码仓库 main 分支，核对基线 SHA：6475ec008f177ad1b8e9ae67ffdf1881760e0d0c。
// 行数按文件物理行统计；Python 非空行（含注释）为 10,313，前端 CSS 单独统计，不混入 TS/TSX。
export const honestNumbers: HonestNumber[] = [
  { value: '12,258', label: '行 Python（src + api）', note: '源码 main @6475ec00；物理行口径，非空行 10,313' },
  { value: '4,896', label: '行 TypeScript / TSX', note: '物理行；非空 4,556；仅 frontend/src，CSS 3 行另计' },
  { value: '189', label: '次 main 提交', note: '2026-10-20 至 2026-12-09；git rev-list --count main' },
  { value: '46', label: '个后端测试文件', note: 'main 中 tests/test_*.py；本次未运行 pytest，不写通过数' },
  { value: '35', label: '份 docs/specs Markdown', note: '关键任务可沿 specs、PR 与 Git 历史追溯；不声称任务卡总数' },
  { value: '29', label: '个路由装饰器', note: '源码 main @6475ec00；统计 api/routes.py 的 HTTP 路由装饰器' },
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
  { name: '数据库', role: '任务历史、投标人资料、项目与项目文档元数据；Alembic 0001 baseline + 0002 projects', notFor: '不可用时主流程可降级继续' },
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

export type SourceAnchor = string | { label: string; path?: string }

export interface ModuleStatusLayer {
  tone: 'main' | 'library' | 'unwired' | 'unmerged'
  title: string
  items: string[]
}

export interface TechModule {
  id: string
  index: string
  track: Track
  title: string
  problem: string
  approach: string
  anchors: SourceAnchor[]
  statusLayers?: ModuleStatusLayer[]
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
    anchors: [
    'src/parsing/toc.py',
    'src/parsing/splitter.py',
    'src/parsing/mineru_client.py',
    'src/parsing/local_parser.py',
    'src/parsing/builder.py',
  ],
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
    anchors: [
    'src/extraction/extractor.py',
    'src/extraction/schema.py',
    'src/extraction/prompts.py',
  ],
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
    anchors: [
    'src/vectorstore/ingest.py',
    'src/vectorstore/retrieval.py',
    'src/vectorstore/chunking.py',
    'src/vectorstore/embedding.py',
  ],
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
    id: 'multidoc',
    index: '04',
    track: 'both',
    title: '多文档项目聚合与项目级事实台账',
    problem:
      '一个招标项目常由主招标文件、补遗、工程量清单和图纸条款共同构成；只按单个 doc_id 建事实表，无法表达补遗覆盖、跨文档来源和项目归属。但多文档能力必须区分「已进入 main、仅为库能力、尚未接入主写作链、位于未合并分支」四种状态，不能把局部接线包装成完整项目级写作闭环。',
    approach:
      '固定 SHA 已落地项目/归属表与 API、ChromaRetriever 的 doc_ids 白名单、确定性生效视图、跨文档事实台账，以及项目级台账在首次生成、章节重建、章节重写和补写四条链路的接入。归属数据库不可用、一文多项目或兄弟文档缺抽取时，统一软退化到单文档台账并写入 report.warnings，避免跨项目串事实。',
    statusLayers: [
      {
        tone: 'main',
        title: '已进入 main：持久化、API 与写作事实链接线',
        items: [
          'src/db/models.py 定义 Project / ProjectDocument；migrations/versions/0002_projects.py 以纯加法迁移建立 project 与 project_document 两表。',
          'api/routes.py 提供 /api/projects 项目 CRUD，以及 /projects/{project_id}/documents 挂载、DELETE 解除归属；删除文档时同步清理项目归属行。',
          'resolve_project_fact_ledger 已接入 src/pipeline.py 首次生成、src/bid_writer/sections.py 的章节重建与重写、src/bid_writer/supplement.py 补写四条链路。',
          '数据库不可用/查询失败、一个文档归属多个项目、兄弟文档缺抽取结果时回退单文档 build_fact_ledger，并通过既有 report.warnings 暴露降级原因。',
        ],
      },
      {
        tone: 'library',
        title: '已交付的确定性库能力',
        items: [
          'ChromaRetriever 支持 doc_ids 多文档 $in 白名单；doc_ids=[] 是显式空作用域并直接返回空结果，不退化为全库检索。',
          'build_effective_view 按主文件、补遗版本升序、清单/图纸等独立来源的固定顺序合并条款；同版本异值进入冲突，不静默择一。',
          'build_project_fact_ledger 合并跨文档事实，累积 FactSource 溯源，并按 EffectiveView 过滤被补遗 superseded 的旧 basic.* 值。',
          'resolve_conflicts 与 ConflictResolution 提供置信度级差裁决、同级冲突回落人工占位等规则；固定 SHA 中仅见库定义和 tests/test_conflict_resolution.py 离线测试引用。',
        ],
      },
      {
        tone: 'unwired',
        title: '未接线或无界面：不能表述为完整多文档写作工作台',
        items: [
          '主写作链 src/pipeline.py 仍以 ChromaRetriever(collection_name(tender.doc_type), doc_id=doc_id) 检索；项目级 doc_ids 检索尚未接入写作生成、章节重写或补写的检索器。',
          'T-100 的项目级检索主要落在 ChromaRetriever 能力与 src/cli/inspect.py 的 inspect --project-id 只读诊断入口。',
          '/api/projects 是后端/API 能力；固定 SHA 的 frontend/src 中未检出 /api/projects 或项目管理页面调用，main 没有对应的项目管理/多文档工作台 UI。',
          'resolve_conflicts 未发现生产写作链 import 或调用；当前生产链保留事实冲突标记和人工处理，不能写成已自动裁决并注入正文。',
        ],
      },
      {
        tone: 'unmerged',
        title: '未合并：T-110 Golden bundle 不是 main CI 门禁',
        items: [
          'T-110 分支 53b3a802e84238b8987cf4d0434b79a399a96b92 中的 eval/datasets/golden/04_multidoc_engineering 尚未合并到固定基线 6475ec008f177ad1b8e9ae67ffdf1881760e0d0c；main 入库 Golden 仍以 01–03 单文档样本为主。',
          '因此多文档逻辑在 main 由 Fake Retriever、临时 SQLite、离线单元/集成测试覆盖；不能把 04_multidoc_engineering bundle 写成 main 已运行的 CI Golden 门禁。',
        ],
      },
    ],
    anchors: [
      'api/routes.py',
      'src/db/models.py',
      'migrations/versions/0002_projects.py',
      'src/vectorstore/retrieval.py',
      'src/extraction/multidoc.py',
      'src/bid_writer/project_facts.py',
      'src/bid_writer/facts.py',
      'src/bid_writer/conflict_resolution.py',
    ],
    boundary:
      '事实台账已跨文档接线，但语义检索仍按当前单文档 doc_id；项目管理 UI、冲突消解生产消费和 T-110 多文档 Golden 门禁均未在固定 main SHA 交付。',
  },
  {
    id: 'workflow',
    index: '05',
    track: 'ai',
    title: '多角色编写工作流与章节并发',
    problem: '章节之间相互独立但每章都要走检索、写作、评审、修订，串行太慢且难以控制质量。',
    approach:
      'Planner 先产出章节计划并映射评分因素；run_write_pipeline 先为各章检索，再用 ThreadPoolExecutor 扇出 run_section_workflow，主线程 as_completed 汇总进度。单章内低分才修订、次数有上限，只有评审分不下降的修订稿才保留。',
    anchors: [
    'src/bid_writer/graph.py',
    'src/bid_writer/workflow.py',
    'src/bid_writer/prompts.py',
    'src/bid_writer/schema.py',
  ],
    snippet: {
      file: 'src/bid_writer/graph.py',
      code: `# graph.py：检索在扇出前完成；章节写评修闭环在 workflow.py
from src.bid_writer.workflow import run_section_workflow

with ThreadPoolExecutor(max_workers=workers) as pool:
    futures = {
        pool.submit(
            run_section_workflow, plan, tender, profile,
            retrieved[plan.id],
            min_score=options.min_score,
            max_revisions=options.max_revisions,
            caller=caller,
            schema=schema,
            ledger=ledger,
        ): plan
        for plan in plans
    }
    for future in as_completed(futures):
        draft = future.result()  # 写作 → 评审 → 有限修订
        drafts.append(draft)
drafts.sort(key=lambda d: d.plan.order)`,
    },
    boundary: '三种章节策略 generate / llm_fill / placeholder 各有边界；重写按章并发仍是已知缺口，长产物批量重写当前串行。',
  },
  {
    id: 'trust',
    index: '06',
    track: 'ai',
    title: '可信度工程：三层覆盖 + 确定性规则（皇冠）',
    problem: '模型自评不可尽信，引用可能越界、可能写禁止的报价、关键事实口径可能漂移。',
    approach:
      '把「安排了 / 写到了 / 有证据」拆成计划、正文、证据三层覆盖，确定性可复算；5 类规则码零模型调用，与 Reviewer 语义评分分通道写入 report。写作前从抽取结果确定性构建全局事实表，正文口径冲突标 FACT_MISMATCH；资料缺失只生成【待填写】占位，外发资料收敛到 7 个白名单字段。',
    anchors: [
    'src/bid_writer/coverage.py',
    'src/bid_writer/rules.py',
    'src/bid_writer/facts.py',
    'src/bid_writer/profile_schema.py',
    'src/db/profile_sanitize.py',
  ],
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
    index: '07',
    track: 'fullstack',
    title: '异步任务、API 契约与可观测性',
    problem: '解析、嵌入、多章编写都是长任务，请求内执行会占连接、无法报进度，也难统一取消重试。',
    approach:
      'FastAPI 只做校验与分发，提交即 202 + job_id，统一轮询 GET /api/jobs/{id}；Celery/Redis 与 local 线程池两套后端复用同一套 run_*_task。job_id 经 ContextVar 贯穿流水线，写结构化 JSONL（start/stage_start/stage_done/end），提供 trace 与 metrics。',
    anchors: [
    'api/routes.py',
    'api/dispatch.py',
    'src/tasks.py',
    'src/observability.py',
    'docs/api-contract.md',
  ],
    boundary: '取消只是不再接收结果，不保证中断已发出的模型调用；local 后端任务态重启即丢，不能与 Celery 持久性混为一谈。',
  },
  {
    id: 'frontend',
    index: '08',
    track: 'fullstack',
    title: 'React / Electron 工作台与多任务状态',
    problem: '长任务运行时用户要能切页、排队多个任务、回来还能看到进度，不能因组件卸载丢状态。',
    approach:
      '任务集合提升到 App 统一持有，单一 poller 1.5s 轮询并以在途锁防重入，终态停轮询但保留快照，页面只保存通道选择。Electron 保持 contextIsolation、禁用 nodeIntegration，IPC 仅放行 upload/ 内路径，下载走可信 Origin 白名单。',
    anchors: [
    'frontend/src/App.tsx',
    'frontend/src/lib/task_state.ts',
    { label: 'frontend/src/pages/*（目录通配，非文件深链）' },
    'frontend/electron/main.cjs',
    'frontend/electron/trust.cjs',
  ],
    boundary: 'jsdom 测不了真实像素与滚动落点，这部分以手动验证为准；共享 API_TOKEN 只挡低成本滥用，不是完整鉴权。',
  },
  {
    id: 'sections',
    index: '09',
    track: 'both',
    title: '章节产物一致性与返工',
    problem: '编辑、重写、锁定、补写都改章节，若各处各自落盘，bid.md / Word / 报告会互相矛盾。',
    approach:
      'sections/ 与 index.json 作为唯一事实源，任何改动后统一重建 bid.md、bid.docx、report.json、outline.json；锁定章节在批量重写时跳过，旧产物首次访问按 bid.md + outline 反推补齐。',
    anchors: [
    'src/bid_writer/sections.py',
    'src/bid_writer/supplement.py',
    'src/bid_writer/docx_export.py',
    'src/bid_writer/assembly.py',
  ],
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
    title: '离线 Golden Data 与真实模式分层',
    body: '离线 Golden Data 使用合成中文招标样本、Fake Caller/脚本夹具和人工期望产物，零网络零费用；抽取链计算字段级 P/R/F1 与未溯源字段率，写作链用 A/B 两臂冻结基线比较单轮直写与评审修订闭环。T-054 真实 caller 与 T-058 真实检索由 --real / --real-retrieval 显式开启，属于手动、非门禁冒烟：不进 CI、不做逐字段通过判定、不回写 golden。T-060 后的真实脱敏样本、冻结报告与 SHA-256 证据包保留在本地且整体 gitignore、不入库；单次真实模型 run 只作为信息性结果，不包装成稳定准确率。',
  },
  {
    title: '分层自动化测试',
    body: '46 个后端测试文件（main 中 tests/test_*.py 的文件数；本次网站更新未运行 pytest，也不宣称通过数）覆盖书签树、分片、schema 容错、幂等入库、规则检查、章节返工与端到端链路；源码 frontend 下 Vitest + Testing Library 覆盖纯函数与组件，jsdom 缺失 API 统一 mock 并登记。',
  },
  {
    title: '任务溯源与 CI',
    body: '关键任务通过 docs/specs、PR 与 Git 历史保留需求、评审与「红灯测试 → 实现」轨迹；未统一盘点任务清单总数，不声称具体任务卡数量。源码 CI 的 backend job 运行 ruff、pytest 和两个离线评测 runner，frontend job 运行 npm test（Vitest + Testing Library）与 npm run build（tsc --noEmit + Vite）。作品集仓库自身的 GitHub Pages workflow 运行 npm run build 后部署，不把作品集站误称为已配置 Vitest 门禁。',
  },
  {
    title: '持久化迁移已进入 main',
    body: 'migrations/versions/0001_baseline.py 建立 Alembic baseline，覆盖 bidder_profile 与 task_history；0002_projects.py 以纯加法迁移建立 project 与 project_document。迁移基线不再列为未来项；本次只核对固定 SHA 文件，不执行数据库迁移，真实部署库仍需先 alembic upgrade head。',
  },
  {
    title: '克制的指标声明',
    body: '未设覆盖率门禁就不安装覆盖率工具、不宣称覆盖率数字；真实模型效果评测不混入离线单元测试，也不把单次真实模型结果外推为稳定准确率。能复算的才写，不能复算的不编。',
  },
]

export const limitations = [
  '多文档事实/条款聚合已部分落地：项目归属、生效视图和项目级事实台账已进入 main，但主写作链检索仍传单个 doc_id，项目级 doc_ids 检索尚未接入写作生成与返工。',
  '/api/projects 项目与文档归属 API 已有，但固定基线没有项目管理/多文档工作台前端，归属维护和多文档审阅仍主要依赖 API、CLI 或数据库。',
  'resolve_conflicts 冲突消解规则库与离线测试已交付，但固定 SHA 未发现生产写作链调用方；异值冲突仍以 FactConflict 和报告/占位提示暴露，未自动注入正文。',
  '单一共享 API_TOKEN，无登录、多用户、多租户与数据库行级隔离；W-3 的认证、pgvector/RLS 仍是后续方向。',
  '章节编辑为纯文本替换，无富文本、版本 diff 与回滚；保存会覆盖当前 sections/ 正文并重建产物。',
  '矢量线框章节（图纸、工程量清单）本地解析几乎取不到正文，依赖 MinerU 版面能力且会标注不可用。',
  '无书签 PDF 只能按页分块，无法恢复章节层级。',
  '重写按章并发缺失，长产物批量重写仍串行。',
]

export const roadmap = [
  '打通项目级 doc_ids 检索到首次生成、重写与补写检索器，使多文档召回与已接线的项目级事实台账匹配。',
  '推进 W-3：正式认证、多租户隔离，并评估 pgvector 与数据库行级安全（RLS）。',
  '建设项目管理/多文档工作台 UI，覆盖项目创建、文档归属、角色/版本维护和跨文档审阅。',
  '补齐章节版本、差异对比与一键回滚，降低纯文本覆盖编辑的误操作成本。',
  '推进多文档 Golden 评测合并入库，并扩充真实版式、图纸/清单和补遗样本。',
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
  { capability: '单章写评修闭环', symbol: 'run_section_workflow', path: 'src/bid_writer/workflow.py' },
  { capability: '确定性规则', symbol: 'check_section_rules / check_fact_consistency', path: 'src/bid_writer/rules.py' },
  { capability: '三层覆盖', symbol: 'compute_evaluation_coverage', path: 'src/bid_writer/coverage.py' },
  { capability: '单文档事实表', symbol: 'build_fact_ledger / FactLedger', path: 'src/bid_writer/facts.py' },
  { capability: '项目与文档归属 API', symbol: '/api/projects · attach/detach project documents', path: 'api/routes.py' },
  { capability: '项目实体', symbol: 'Project / ProjectDocument', path: 'src/db/models.py' },
  { capability: '项目表迁移', symbol: '0002_projects · down_revision=0001_baseline', path: 'migrations/versions/0002_projects.py' },
  { capability: '项目级检索', symbol: 'ChromaRetriever(doc_ids=...) · scoped_doc_ids', path: 'src/vectorstore/retrieval.py' },
  { capability: '补遗生效视图', symbol: 'build_effective_view / clauses_from_tender_document', path: 'src/extraction/multidoc.py' },
  { capability: '项目级事实台账接线', symbol: 'resolve_project_fact_ledger / ProjectLedgerResult', path: 'src/bid_writer/project_facts.py' },
  { capability: '跨文档事实表', symbol: 'build_project_fact_ledger / SourcedTender / FactSource', path: 'src/bid_writer/facts.py' },
  { capability: '冲突消解规则库', symbol: 'resolve_conflicts / ConflictResolution', path: 'src/bid_writer/conflict_resolution.py' },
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
  { code: 'CITE_DOC_MISMATCH', meaning: '按当前单文档 expected_doc_id 检查检索片段 metadata.doc_id；固定基线尚未按整个项目的 doc_ids 白名单校验写作引用' },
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
