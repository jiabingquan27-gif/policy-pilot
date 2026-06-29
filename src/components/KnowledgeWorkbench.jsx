import { AlertCircle, Database, RotateCcw, Search, ShieldCheck, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { policyTypes } from '../data/documents'
import { exampleQuestions } from '../data/examples'
import { answerPolicyQuestion } from '../utils/retrieval'
import RetrievalResults from './RetrievalResults'

export default function KnowledgeWorkbench({ initialQuestion, initialPolicyType, onUseExample }) {
  const [question, setQuestion] = useState(initialQuestion || '')
  const [policyType, setPolicyType] = useState(initialPolicyType || '全部制度')
  const [report, setReport] = useState(null)
  const [error, setError] = useState('')
  const [copyStatus, setCopyStatus] = useState('')

  const runSearch = () => {
    setCopyStatus('')
    if (!question.trim()) {
      setError('请先输入制度相关问题。')
      return
    }
    setError('')
    setReport(answerPolicyQuestion(question, policyType))
  }

  const fillExample = () => {
    const example = exampleQuestions[0]
    setQuestion(example.question)
    setPolicyType(example.policyType)
    onUseExample?.(example.question, example.policyType)
  }

  const clear = () => {
    setQuestion('')
    setPolicyType('全部制度')
    setReport(null)
    setError('')
    setCopyStatus('')
  }

  const copyMarkdown = async (markdown) => {
    try {
      await navigator.clipboard.writeText(markdown)
      setCopyStatus('已复制完整 Markdown 报告')
    } catch {
      setCopyStatus('复制失败，请手动选择报告内容复制')
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-black text-teal-700">Knowledge Base Workbench</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">知识库工作台</h1>
          <p className="mt-3 max-w-3xl text-slate-600">
            输入员工问题，选择制度范围，系统会在本地制度片段中模拟检索并生成带引用来源的结构化回答。
          </p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-bold text-blue-700">
          <Database size={16} />
          6 类制度 · 本地规则检索
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-black text-slate-950">员工问题</p>
              <p className="mt-1 text-sm text-slate-500">建议输入完整业务场景，检索命中率会更高。</p>
            </div>
            <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500 sm:inline-flex">
              Query Input
            </span>
          </div>
          <textarea
            className="mt-4 min-h-44 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 p-4 text-base leading-7 text-slate-800 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
            id="policy-question"
            aria-label="员工问题"
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="例如：病假需要提供什么材料？出差打车可以报销吗？迟到会怎么处理？"
            value={question}
          />

          <div className="mt-6">
            <p className="text-sm font-black text-slate-950">制度范围</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {policyTypes.map((type) => (
                <button
                  className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                    policyType === type
                      ? 'border-slate-950 bg-slate-950 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:text-teal-700'
                  }`}
                  key={type}
                  onClick={() => setPolicyType(type)}
                  type="button"
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {error ? (
            <p className="mt-5 flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700">
              <AlertCircle size={16} />
              {error}
            </p>
          ) : null}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button className="btn-primary" onClick={runSearch} type="button">
              <Search size={18} />
              开始检索
            </button>
            <button className="btn-secondary" onClick={clear} type="button">
              <RotateCcw size={18} />
              清空
            </button>
            <button className="btn-secondary" onClick={fillExample} type="button">
              <Sparkles size={18} />
              填入示例
            </button>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-slate-950 p-5 text-white shadow-card">
            <p className="text-sm font-semibold text-teal-200">当前制度范围</p>
            <p className="mt-2 text-3xl font-black">{policyType}</p>
            <p className="mt-3 text-sm leading-6 text-slate-300">筛选范围会影响候选片段排序，但低置信问题仍会提示人工确认。</p>
          </div>

          <div className="card-subtle p-5">
            <h2 className="text-lg font-black text-slate-950">检索流程</h2>
            <ol className="mt-4 space-y-3 text-sm text-slate-600">
              {['抽取问题关键词', '匹配制度标题、正文与标签', '返回 Top 3 片段', '生成结构化回答', '展示引用与人工确认提示'].map((item, index) => (
                <li className="flex items-center gap-3 rounded-2xl bg-white px-3 py-3 shadow-sm" key={item}>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-50 text-xs font-black text-teal-700">
                    {index + 1}
                  </span>
                  <span className="font-semibold">{item}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5 shadow-card">
            <div className="flex items-center gap-2 text-sm font-black text-amber-800">
              <ShieldCheck size={18} />
              风险提醒
            </div>
            <p className="mt-3 text-sm leading-6 text-amber-800">
              当前版本只做本地规则模拟，不代表真实制度解释。低置信或涉及争议的问题应交由 HR 或制度负责人确认。
            </p>
          </div>
        </aside>
      </div>

      <div className="mt-8">
        <RetrievalResults copyStatus={copyStatus} onCopy={copyMarkdown} report={report} />
      </div>
    </main>
  )
}
