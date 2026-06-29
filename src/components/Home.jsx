import { ArrowRight, CheckCircle2, Database, FileSearch, LockKeyhole, ShieldCheck, Sparkles } from 'lucide-react'

const capabilities = ['制度问答', '文档片段检索', '来源引用', '置信度提示', '不确定拒答', '企业知识库']
const flow = ['用户提问', '检索制度片段', '生成基于资料的回答', '展示引用来源', '人工确认低置信问题']

export default function Home({ onNavigate, onFillExample }) {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-slate-200 bg-[linear-gradient(135deg,#f8fafc_0%,#ecfeff_42%,#eef2ff_100%)]">
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-r from-blue-600/10 via-teal-500/10 to-cyan-400/10" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.04fr_0.96fr] lg:px-8 lg:py-20">
          <div className="relative flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-3 py-1.5 text-sm font-bold text-teal-700 shadow-sm backdrop-blur">
              <ShieldCheck size={16} />
              Frontend MVP · Local RAG Simulation
            </div>
            <h1 className="max-w-3xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              PolicyPilot
            </h1>
            <p className="mt-3 text-2xl font-black text-slate-700">企业制度问答助手</p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              让员工不用翻制度，也能快速找到准确答案。基于企业制度文档进行问答，回答必须带引用来源，不确定时明确提示人工确认。
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {capabilities.map((item) => (
                <span className="rounded-full border border-white bg-white/85 px-3 py-1.5 text-sm font-bold text-slate-700 shadow-sm" key={item}>
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button className="btn-primary" onClick={() => onNavigate('workbench')} type="button">
                开始问答 <ArrowRight size={18} />
              </button>
              <button className="btn-secondary" onClick={() => onNavigate('documents')} type="button">
                查看制度库
              </button>
              <button className="btn-secondary" onClick={() => onNavigate('examples')} type="button">
                查看示例问题
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-6 top-10 hidden h-28 w-28 rounded-full bg-teal-300/20 blur-3xl lg:block" />
            <div className="relative rounded-3xl border border-white/80 bg-white/90 p-4 shadow-2xl shadow-slate-900/10 backdrop-blur sm:p-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-950 p-4 text-white">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-teal-200">Report Preview</p>
                    <h2 className="mt-2 text-2xl font-black">病假材料问答</h2>
                  </div>
                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-black text-emerald-200">高置信度</span>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  <Metric icon={<FileSearch size={18} />} label="命中文档" value="3" dark />
                  <Metric icon={<Database size={18} />} label="最高匹配" value="92%" dark />
                  <Metric icon={<CheckCircle2 size={18} />} label="人工确认" value="建议" dark />
                </div>
              </div>

              <div className="mt-4 space-y-4">
                <PreviewRow label="员工问题" value="病假需要提供什么材料？" />
                <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-cyan-50/70 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-700">Structured Answer</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    员工申请病假应上传诊断证明、病假建议单或就诊记录；连续病假超过 3 个工作日需补充病历或复诊材料。
                  </p>
                </div>
                <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
                  <div className="flex items-center gap-2 text-sm font-black text-blue-900">
                    <LockKeyhole size={16} />
                    引用来源
                  </div>
                  <p className="mt-2 text-sm font-semibold text-slate-600">[1]《请假制度》3.2 病假申请材料</p>
                </div>
                <p className="text-xs font-semibold text-slate-500">示例预览，仅用于展示制度问答报告结构。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          {capabilities.map((item) => (
            <div className="card-subtle p-5" key={item}>
              <Sparkles className="text-teal-600" size={18} />
              <p className="mt-4 text-sm font-semibold text-slate-500">Capability</p>
              <p className="mt-1 text-lg font-black text-slate-950">{item}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold text-teal-700">RAG Workflow</p>
              <h2 className="mt-1 text-2xl font-black text-slate-950">制度问答流程</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-500">强调“先检索，再回答，再引用”，避免无依据的制度解释。</p>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-5">
            {flow.map((item, index) => (
              <button
                className="group rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:-translate-y-1 hover:border-teal-200 hover:bg-white hover:shadow-card"
                key={item}
                onClick={() => index === 0 && onFillExample?.('病假需要提供什么材料？', '请假制度')}
                type="button"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-teal-50 text-sm font-black text-teal-700 group-hover:bg-teal-600 group-hover:text-white">
                  {index + 1}
                </span>
                <p className="mt-4 text-sm font-black text-slate-800">{item}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

function PreviewRow({ label, value }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</p>
      <p className="mt-1 font-black text-slate-900">{value}</p>
    </div>
  )
}

function Metric({ icon, label, value, dark = false }) {
  return (
    <div className={dark ? 'rounded-2xl border border-white/10 bg-white/10 p-3' : 'rounded-2xl border border-slate-200 bg-white p-3'}>
      <div className={dark ? 'flex items-center gap-2 text-teal-200' : 'flex items-center gap-2 text-teal-600'}>{icon}</div>
      <p className={dark ? 'mt-2 text-xs font-semibold text-slate-300' : 'mt-2 text-xs font-semibold text-slate-500'}>{label}</p>
      <p className={dark ? 'text-lg font-black text-white' : 'text-lg font-black text-slate-950'}>{value}</p>
    </div>
  )
}
