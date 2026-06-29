import { CheckCircle2, Clipboard, Download } from 'lucide-react'
import ConfidenceBadge from './ConfidenceBadge'
import { buildMarkdownReport } from '../utils/exportMarkdown'

export default function AnswerPanel({ report, copyStatus, onCopy }) {
  if (!report) return null

  const markdown = buildMarkdownReport(report)
  const downloadMarkdown = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'PolicyPilot-问答报告.md'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
      <div className="border-b border-slate-200 bg-[linear-gradient(135deg,#f8fafc,#ecfeff)] px-5 py-5 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-black text-teal-700">Structured Answer</p>
            <h2 className="mt-1 text-2xl font-black text-slate-950">基于资料的回答</h2>
          </div>
          <ConfidenceBadge confidence={report.confidence} />
        </div>
      </div>

      <div className="space-y-6 p-5 sm:p-6">
        <Block title="简明回答" featured>
          <p className="leading-7 text-slate-700">{report.answer.summary}</p>
        </Block>
        <GridList title="制度依据" items={report.answer.basis} />
        <GridList ordered title="办理步骤" items={report.answer.steps} />
        <GridList title="需要材料" items={report.answer.materials} />
        <GridList title="注意事项" items={report.answer.cautions} />

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm font-black text-amber-800">人工确认提示</p>
          <p className="mt-2 text-sm leading-6 text-amber-800">{report.answer.humanReviewNote}</p>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
          <button className="btn-primary" onClick={() => onCopy(markdown)} type="button">
            <Clipboard size={18} />
            复制回答
          </button>
          <button className="btn-secondary" onClick={downloadMarkdown} type="button">
            <Download size={18} />
            导出 Markdown
          </button>
          {copyStatus ? (
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700">
              <CheckCircle2 size={16} />
              {copyStatus}
            </span>
          ) : null}
        </div>
      </div>
    </section>
  )
}

function Block({ title, children, featured = false }) {
  return (
    <div className={featured ? 'rounded-2xl border border-teal-100 bg-teal-50/60 p-4' : ''}>
      <h3 className="text-sm font-black text-slate-950">{title}</h3>
      <div className="mt-2">{children}</div>
    </div>
  )
}

function GridList({ title, items, ordered = false }) {
  const Tag = ordered ? 'ol' : 'ul'
  return (
    <Block title={title}>
      <Tag className={`grid gap-2 text-sm text-slate-700 ${ordered ? 'list-decimal pl-5' : ''}`}>
        {items.map((item, index) => (
          <li className={ordered ? 'pl-1 leading-6' : 'rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 leading-6'} key={`${item}-${index}`}>
            {item}
          </li>
        ))}
      </Tag>
    </Block>
  )
}
