import { ArrowRight, BadgeCheck } from 'lucide-react'
import { exampleQuestions } from '../data/examples'

export default function QuestionExamples({ onUseExample }) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-bold text-teal-700">Question Examples</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">问答示例</h1>
          <p className="mt-3 max-w-3xl text-slate-600">
            6 个常见企业制度问题，覆盖请假、报销、考勤、福利等场景，适合快速展示检索、引用和置信度能力。
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {exampleQuestions.map((example) => (
          <article className="card flex flex-col p-5" key={example.id}>
            <div className="flex items-start justify-between gap-4">
              <span className="rounded-full bg-teal-50 px-3 py-1 text-sm font-bold text-teal-700">{example.policyType}</span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-slate-600">
                {example.expectedConfidence}置信
              </span>
            </div>
            <h2 className="mt-5 text-2xl font-black leading-tight text-slate-950">{example.question}</h2>
            <div className="mt-5 flex gap-3 rounded-xl bg-slate-50 p-4">
              <BadgeCheck className="mt-0.5 shrink-0 text-teal-600" size={19} />
              <div>
                <p className="text-sm font-black text-slate-950">适合展示的能力</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">{example.ability}</p>
              </div>
            </div>
            <button className="btn-primary mt-5" onClick={() => onUseExample(example.question, example.policyType)} type="button">
              一键填入工作台 <ArrowRight size={18} />
            </button>
          </article>
        ))}
      </div>
    </main>
  )
}
