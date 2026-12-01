# 求职作品集网站（Portfolio Site）

面向 **AI 应用 / LLM 工程师 + 全栈开发** 岗位的个人作品集门户。旗舰项目是「招标文件多角色
LLM 工作流系统」，本站以工程深度为主、每个技术论断都附源码锚点；演示采用截图 + 录屏 +
可交互架构图，不做在线可操作 Demo。纯静态站，免费托管即可上线。

## 给新对话的交接说明

- 背景与完整信息架构见 `docs/求职作品集网站-内容蓝图.md`。
- 标书项目不在本仓库内；写技术内容所需的符号、文件地图与已核对代码片段见
  `docs/源码锚点参考.md`（本仓库自包含，无需挂载另一个本地目录）。
- 素材生产规范与安全要求见 `docs/截图录屏拍摄清单.md`（截图与录屏已按该清单产出并完成核查）。
- 全站文案集中在 `src/data/content.ts`，改字一般不用动组件；匿名身份（handle / 邮箱 / GitHub）集中在该文件顶部的 `profile`。

## 技术栈

React 19 + TypeScript + Vite + Tailwind CSS v4 + react-router-dom（HashRouter，
保证任意静态托管与 file:// 下路由可用）。无后端、无数据库、无网络字体依赖。

## 设计身份：审计档案 / Audit Dossier

墨蓝深色底 + 暖纸色文字 + 印章朱砂（仅用于风险/规则码/激活态，语义化的红笔批注）+
青绿（通过/证据）。衬线体只用于首页与页头的 manifesto 宣言；等宽字体只出现在真实代码、
文件路径与规则码上。版式以细分隔线和弱圆角档案卡片为主，避免同质化 SaaS 卡片堆。
设计令牌集中在 `src/index.css` 的 `@theme`。

## 目录结构

```
public/assets/
  architecture/   架构交互图（单文件 HTML，已脱敏扫描）
  downloads/      可下载的合成样例（bid.md / outline.json / extraction.json）
  screenshots/    9 张产品截图（合成数据，已做敏感信息核查）
  video/          演示录屏 demo.mp4 与封面 poster.png（preload="none" 按需加载）
src/
  data/content.ts      全站内容数据（文案、锚点、模块、故事、数字墙）
  components/          Layout（导航/页脚）与 ui（Section/CodeBlock/Funnel 等）
  pages/               Home / Project（深度页）/ About / Contact / NotFound
docs/                  蓝图、源码锚点参考、拍摄清单
```

## 常用命令

```bash
npm install
npm run dev       # 本地开发
npm run build     # tsc --noEmit + vite build，产物在 dist/
npm run preview   # 预览构建产物
```

## 上线状态与后续可选项

- 9 张截图、录屏与封面已就位，素材均使用合成虚构数据并通过敏感信息核查；匿名身份集中在
  `src/data/content.ts` 顶部的 `profile`（`displayHandle` / `githubHandle` / `githubUrl` /
  `email`），如需更换同步修改即可，全站不出现真名、简历或其他可识别个人信息。
- 代码锚点目前以 `PathChip` 纯文本路径展示；仓库公开后可按 `docs/源码锚点参考.md` 第 5 节
  换成 GitHub 深链（行号建议在链接稳定后再补，避免重构后漂移成死链）。
- 如需补充 `bid.docx / report.json / facts.json` 等样例，先脱敏（report.json 的本机绝对路径
  字段必须清除）再放入 `public/assets/downloads/`，并在 `content.ts` 的 `assets.downloads` 登记。

## 安全与诚信红线

- **匿名化**：全站只用 GitHub handle（@chenjson）代称，不放真名、简历、电话、住址等可识别个人信息；
  联系渠道仅保留求职邮箱（不含真名）与 GitHub 链接。
- **前雇主表述口径**：项目表述为「源于在科大讯飞接触标书编写系统的经历、个人从零独立重构的学习版」，
  明确不是任何公司的线上系统，未复用原雇主代码、文档、客户数据或内部模板，且演示效果与真实生产系统差距明显。
  对外讲述时保持这一口径，不展示、不暗示任何内部保密信息。
- `.env`、含真实 IP/账号/token 的演示手册绝不进入本仓库；`.gitignore` 已默认忽略 `.env*`。
- 所有演示素材只用合成虚构数据；report.json 含本机绝对路径，放入前必须脱敏。
- 数字墙只放可复算口径（代码行数、提交数、测试文件数等），不写虚构 QPS/用户数/准确率。

## 部署

通过 GitHub Actions 部署到 GitHub Pages：推送 main 分支后，`.github/workflows/deploy.yml`
执行 `npm ci && npm run build` 并发布 dist/，站点地址为
<https://chenjson59-jpg.github.io/portfolio/>（需在仓库 Settings → Pages 将 Source 设为
GitHub Actions）。`vite.config.ts` 已设 `base: './'`，项目子路径可直接加载；HashRouter
无需服务端重写规则，日后迁移到其他静态托管同样可用。
