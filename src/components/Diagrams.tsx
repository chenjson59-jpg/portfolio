import { Fragment, type ReactNode } from 'react'
import { archLayers, workflowPhases, type FlowNode } from '../data/content'

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded border border-line bg-panel-2 px-2 py-1 text-xs text-mute">
      {children}
    </span>
  )
}

// 分层架构图：自上而下的请求/执行横截面，层间标注协议与异步边界
export function LayeredArchitecture() {
  return (
    <div>
      {archLayers.map((layer, i) => (
        <div key={layer.index}>
          <div className="dossier p-4 sm:p-5">
            <div className="grid gap-3 sm:grid-cols-[190px_1fr] sm:items-center">
              <div>
                <div className="codeface text-[11px] text-faint">{layer.index}</div>
                <div className="text-sm font-medium text-paper">{layer.name}</div>
                <div className="codeface mt-0.5 text-[11px] text-teal">{layer.tech}</div>
              </div>
              <div>
                {layer.pairs ? (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {layer.pairs.map((p) => (
                      <div key={p.name} className="rounded border border-line bg-panel-2 p-3">
                        <div className="text-[13px] font-medium text-paper">{p.name}</div>
                        <div className="codeface text-[10.5px] text-faint">{p.tech}</div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {p.items.map((it) => (
                            <span key={it} className="rounded border border-line px-1.5 py-0.5 text-[11px] text-mute">
                              {it}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {layer.items.map((it) => (
                      <Chip key={it}>{it}</Chip>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {layer.down && i < archLayers.length - 1 && (
            <div className="flex justify-center" aria-hidden>
              <div className="flex flex-col items-center">
                <span
                  className={`codeface my-1.5 rounded-full border px-2.5 py-0.5 text-[10.5px] ${
                    layer.async ? 'seal-stamp' : 'border-line text-faint'
                  }`}
                >
                  {layer.down}
                </span>
                <span className="h-4 w-px bg-line" />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function Arrow() {
  return (
    <li aria-hidden className="flex shrink-0 items-center justify-center px-0.5 text-faint">
      <span className="hidden lg:block">→</span>
      <span className="lg:hidden">↓</span>
    </li>
  )
}

function Node({ node }: { node: FlowNode }) {
  if (node.kind === 'async') {
    return (
      <li className="flex shrink-0 items-center">
        <span className="seal-stamp rounded-full px-3 py-1.5 text-center text-[12px]">{node.label}</span>
      </li>
    )
  }

  if (node.kind === 'loop') {
    return (
      <li className="shrink-0 rounded-lg border border-teal/40 bg-panel-2 p-3 lg:min-w-[300px]">
        <div className="teal-stamp inline-block rounded px-2 py-0.5 text-[11px]">{node.title}</div>
        <ol className="mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-1.5">
          {node.steps.map((step, idx) => (
            <li key={step} className="flex items-center gap-1.5">
              <span className="rounded border border-line bg-panel px-2 py-1 text-[11.5px] text-paper">{step}</span>
              {idx < node.steps.length - 1 && <span aria-hidden className="text-faint">→</span>}
            </li>
          ))}
        </ol>
        <p className="mt-2 text-[11px] leading-relaxed text-faint">{node.note}</p>
      </li>
    )
  }

  return (
    <li className="dossier shrink-0 p-3 lg:max-w-[178px]">
      <div className="text-[13px] font-medium leading-snug text-paper">{node.label}</div>
      {node.sub && <div className="codeface mt-1 text-[10.5px] leading-relaxed text-mute">{node.sub}</div>}
    </li>
  )
}

// 端到端工作流：两阶段（接入流 / 编写流），以 202 为异步边界，含章节并发循环
export function WorkflowDiagram() {
  return (
    <div className="space-y-8">
      {workflowPhases.map((phase) => (
        <div key={phase.id}>
          <h3 className="text-sm font-medium text-paper">
            {phase.title}
            <span className="ml-2 text-xs font-normal text-faint">{phase.subtitle}</span>
          </h3>
          <div className="mt-3">
            <ol className="flex flex-col gap-2 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-2 lg:gap-y-3">
              {phase.flow.map((node, idx) => (
                <Fragment key={idx}>
                  <Node node={node} />
                  {idx < phase.flow.length - 1 && <Arrow />}
                </Fragment>
              ))}
            </ol>
          </div>
        </div>
      ))}
      <p className="text-xs leading-relaxed text-faint">
        红色 <span className="seal-stamp rounded px-1.5 py-0.5">202</span> 是同步/异步的分界：接口校验入队后立即返回，
        真正的解析、抽取与多章节编写都在 Worker 内完成，前端凭 job_id 轮询统一任务视图。
      </p>
    </div>
  )
}
