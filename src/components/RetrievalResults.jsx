import { AlertTriangle, FileText, SearchCheck } from 'lucide-react'
import AnswerPanel from './AnswerPanel'
import ConfidenceBadge from './ConfidenceBadge'

export default function RetrievalResults({ report, copyStatus, onCopy }) {
  if (!report) {
    return (
      <section className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-8 text-center shadow-sm">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-blue-50 to-teal-50 text-teal-700">
          <SearchCheck size={28} />
        </div>
        <h2 className="mt-4 text-2xl font-black text-slate-950">等待问题输入</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-600">
          输入企业制度相关问题后，系统会在本地制度片段中模拟检索，并生成带引用来源的结构化回答。
        </p>
      </section>
    )
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <DashboardCard label="当前问题" value={report.question} wide />
        <DashboardCard label="命中文档数量" value={`${report.matches.length} 条`} />
        <DashboardCard label="最高匹配度" value={`${report.topScore}%`} />
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
          <p className="text-sm font-semibold text-slate-500">置信度</p>
          <div className="mt-4">
            <ConfidenceBadge confidence={report.confidence} />
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-500">{report.confidence.description}</p>
        </div>
        <DashboardCard label="建议人工确认" value={report.requiresHumanReview ? '是' : '否'} />
      </section>

      {report.requiresHumanReview ? (
        <div className="flex gap-3 rounded-3xl border border-amber-200 bg-amber-50 p-4 text-amber-800 shadow-sm">
          <AlertTriangle className="mt-0.5 shrink-0" size={20} />
          <p className="text-sm leading-6">
            当前问题置信度不是高置信结果，建议由 HR、直属主管或制度负责人进行人工确认后再执行。
          </p>
        </div>
      ) : null}

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-black text-teal-700">Retrieved Evidence</p>
            <h2 className="mt-1 text-2xl font-black text-slate-950">Top 3 命中文档片段</h2>
          </div>
          <p className="text-sm font-semibold text-slate-500">按匹配度排序，回答必须引用来源。</p>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {report.matches.map((match, index) => (
            <article
              className="group rounded-3xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-4 transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-card"
              key={match.id}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex rounded-full bg-slate-950 px-2.5 py-1 text-xs font-black text-white">
                    #{index + 1}
                  </span>
                  <p className="mt-3 text-base font-black text-slate-950">{match.documentTitle}</p>
                  <p className="mt-1 text-xs font-bold text-slate-500">{match.sectionTitle}</p>
                </div>
                <span className="rounded-full border border-teal-100 bg-teal-50 px-3 py-1 text-sm font-black text-teal-700">
                  {match.matchRate}%
                </span>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-700">{match.content}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {match.matchedKeywords.map((keyword) => (
                  <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-600" key={keyword}>
                    {keyword}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <AnswerPanel copyStatus={copyStatus} onCopy={onCopy} report={report} />

      <section className="rounded-3xl border border-blue-100 bg-blue-50/50 p-5 shadow-card sm:p-6">
        <h2 className="flex items-center gap-2 text-2xl font-black text-slate-950">
          <FileText size={22} />
          引用来源
        </h2>
        <div className="mt-4 space-y-3">
          {report.citations.length ? (
            report.citations.map((item) => (
              <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm" key={item.index}>
                <p className="text-sm font-black text-slate-900">
                  [{item.index}]《{item.documentTitle}》- {item.sectionTitle}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.content}</p>
              </div>
            ))
          ) : (
            <p className="text-slate-600">未检索到明确引用来源。</p>
          )}
        </div>
      </section>
    </div>
  )
}

function DashboardCard({ label, value, wide = false }) {
  return (
    <div className={`rounded-3xl border border-slate-200 bg-white p-5 shadow-card ${wide ? 'md:col-span-2 lg:col-span-1' : ''}`}>
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-2 line-clamp-2 text-2xl font-black text-slate-950">{value}</p>
    </div>
  )
}
