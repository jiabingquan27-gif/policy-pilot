import { BookOpen, CalendarDays, Eye } from 'lucide-react'
import { documentSummaries } from '../data/documents'

export default function DocumentLibrary() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-7">
        <p className="text-sm font-bold text-teal-700">Policy Documents</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">制度文档库</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          内置 6 类企业制度，每类至少 4 条制度片段，用于模拟 RAG 检索、来源引用和置信度判断。
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {documentSummaries.map((doc) => (
          <article className="card p-5" key={doc.type}>
            <div className="flex items-start justify-between gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-50 text-teal-700">
                <BookOpen size={23} />
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-slate-600">{doc.clauseCount} 条片段</span>
            </div>
            <h2 className="mt-5 text-2xl font-black text-slate-950">{doc.title}</h2>
            <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-slate-500">
              <CalendarDays size={16} />
              更新于 {doc.updatedAt}
            </div>
            <div className="mt-5">
              <p className="text-sm font-black text-slate-950">覆盖问题</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {doc.coveredQuestions.map((keyword) => (
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600" key={keyword}>
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
            <details className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-bold text-slate-800">
                <Eye size={16} />
                查看示例片段
              </summary>
              <div className="mt-4 space-y-3">
                {doc.sampleFragments.map((fragment) => (
                  <div className="rounded-lg bg-white p-3" key={fragment.id}>
                    <p className="text-sm font-black text-slate-900">{fragment.sectionTitle}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{fragment.content}</p>
                  </div>
                ))}
              </div>
            </details>
          </article>
        ))}
      </div>
    </main>
  )
}
