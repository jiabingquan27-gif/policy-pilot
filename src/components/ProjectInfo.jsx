import {
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  Gauge,
  Layers3,
  Route,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

const sections = [
  {
    title: '项目背景',
    icon: <BriefcaseBusiness size={20} />,
    content:
      '企业制度通常分散在员工手册、报销制度、考勤制度和入职流程中，员工很难快速找到准确答案。PolicyPilot 将制度问答流程产品化，强调检索依据、置信度和人工确认边界。',
  },
  {
    title: '目标用户',
    icon: <Layers3 size={20} />,
    content: 'HR 运营、AI 应用助理、RAG 应用助理、企业知识库运营、AI 产品运营，以及需要快速查询制度的普通员工。',
  },
  {
    title: '解决痛点',
    icon: <CheckCircle2 size={20} />,
    content:
      '减少员工翻文档成本，避免无来源回答，区分高低置信问题，并让制度解释保留人工复核入口，降低企业内部知识问答的误导风险。',
  },
  {
    title: 'RAG 流程设计',
    icon: <Route size={20} />,
    content: '用户提问 → 本地制度片段检索 → Top 3 来源排序 → 结构化回答 → 引用来源展示 → 低置信人工确认。',
  },
  {
    title: '核心功能',
    icon: <Sparkles size={20} />,
    content: '制度类型筛选、关键词抽取、文档片段检索、置信度提示、低置信拒答、结构化回答、来源引用、复制与 Markdown 导出。',
  },
  {
    title: '当前版本',
    icon: <ShieldCheck size={20} />,
    content: '前端 MVP，使用本地静态制度片段和规则算法模拟检索问答，不接入真实大模型 API、向量数据库或企业后台。',
  },
  {
    title: '当前限制',
    icon: <ShieldCheck size={20} />,
    content: '无法解析真实 PDF，无法进行语义向量召回，不具备权限控制，也不能替代 HR、法务或制度负责人对争议问题的最终解释。',
  },
  {
    title: '后续规划',
    icon: <ArrowUpRight size={20} />,
    content: '接入真实文档解析、向量数据库、RAG 事实核查、多轮追问、批量制度问答评估和企业权限体系。',
  },
  {
    title: '适合投递岗位',
    icon: <BriefcaseBusiness size={20} />,
    content: 'AI 应用助理、RAG 应用助理、AI 产品运营、AIGC 质检、知识库运营、初级前端产品型开发岗位。',
  },
]

const aiFlow = [
  '我负责项目选题和需求拆解',
  '使用 ChatGPT 设计制度问答流程和产品结构',
  '使用 Codex 辅助生成前端 MVP',
  '根据功能清单进行测试验收',
  '发现 UI、术语、置信度提示等问题后继续迭代',
]

const highlights = ['本地规则模拟 RAG', '来源引用强约束', '低置信拒答', '人工确认边界', '作品集级 UI']

const maturityItems = [
  {
    title: '产品闭环',
    icon: <CheckCircle2 size={20} />,
    content: '已覆盖从员工提问、制度片段检索、结构化回答、来源引用、置信度判断到 Markdown 导出的完整演示链路。',
  },
  {
    title: '可信度边界',
    icon: <ShieldCheck size={20} />,
    content: '明确区分本地规则模拟与真实 RAG 系统，低置信问题不会编造制度结论，并保留人工确认提示。',
  },
  {
    title: '展示成熟度',
    icon: <Gauge size={20} />,
    content: '页面有首页、工作台、制度库、示例、项目说明和 README 截图，适合 GitHub、简历和面试展示。',
  },
]

const decisions = [
  '不接真实大模型 API：避免把作品集 MVP 伪装成线上生产系统，先展示产品流程和安全边界。',
  '回答必须带来源：企业制度问答不能只给结论，必须让用户知道依据来自哪份制度、哪个章节。',
  '低置信拒答：当问题与制度库无关或证据不足时，系统提示人工确认，而不是生成看似合理的答案。',
  '保留人工复核：制度解释涉及组织规则和例外情况，最终结论应由 HR 或制度负责人确认。',
]

const acceptanceItems = [
  '首页、导航、工作台、制度库、示例、项目说明均可正常访问。',
  '示例问题可一键填入工作台，点击检索后返回 Top 3 制度片段。',
  '回答包含简明结论、制度依据、办理步骤、材料清单、注意事项和引用来源。',
  '无关问题会触发低置信提示，不输出编造性制度结论。',
  '复制与导出 Markdown 可用，npm test / npm run lint / npm run build 均通过。',
]

const interviewFocus = [
  '知识库工作台：展示核心 RAG 问答流程和制度类型筛选。',
  'Top 3 检索片段：展示来源引用意识和可解释性设计。',
  '低置信拒答：展示 AI 安全边界和不确定性处理。',
  'README 与截图：展示项目包装、验收记录和作品集表达能力。',
]

export default function ProjectInfo() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 text-white shadow-2xl shadow-slate-900/10">
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
          <div>
            <p className="text-sm font-black text-teal-200">Portfolio Case Study</p>
            <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">PolicyPilot｜企业制度问答助手</h1>
            <p className="mt-5 max-w-4xl text-lg leading-8 text-slate-200">
              一个面向 AI 应用助理、RAG 应用助理和企业知识库运营岗位的前端作品集项目，用本地规则模拟企业制度问答闭环。
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {highlights.map((item) => (
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-sm font-bold text-slate-100" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <PortfolioMetric label="制度类别" value="6" />
            <PortfolioMetric label="内置片段" value="24+" />
            <PortfolioMetric label="核心流程" value="5步" />
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {sections.map((section) => (
          <article className="card-subtle p-5" key={section.title}>
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-teal-50 text-teal-700">{section.icon}</div>
            <h2 className="mt-4 text-xl font-black text-slate-950">{section.title}</h2>
            <p className="mt-3 leading-7 text-slate-600">{section.content}</p>
          </article>
        ))}
      </section>

      <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
        <p className="text-sm font-black text-teal-700">Maturity Review</p>
        <h2 className="mt-1 text-2xl font-black text-slate-950">作品集成熟度判断</h2>
        <p className="mt-3 max-w-4xl leading-7 text-slate-600">
          当前项目已经不是单页静态 Demo，而是一个具备完整业务闭环、明确 AI 边界和可验证交互的前端 MVP。它仍不是生产级 RAG 系统，但已经足够用于展示产品拆解、AI 应用流程理解、前端实现和面试讲解能力。
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {maturityItems.map((item) => (
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-4" key={item.title}>
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-teal-50 text-teal-700">{item.icon}</div>
              <h3 className="mt-4 font-black text-slate-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.content}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-6 grid gap-5 lg:grid-cols-2">
        <InfoList
          eyebrow="Product Decisions"
          icon={<Layers3 size={20} />}
          items={decisions}
          title="关键设计取舍"
        />
        <InfoList
          eyebrow="Acceptance"
          icon={<ClipboardCheck size={20} />}
          items={acceptanceItems}
          title="可量化验收标准"
        />
      </section>

      <section className="mt-6 rounded-3xl border border-blue-100 bg-blue-50/60 p-6 shadow-card">
        <div className="flex items-center gap-2 text-sm font-black text-blue-800">
          <Eye size={20} />
          面试官可重点查看
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {interviewFocus.map((item) => (
            <div className="rounded-2xl border border-blue-100 bg-white p-4 text-sm font-bold leading-6 text-slate-700" key={item}>
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
        <p className="text-sm font-black text-teal-700">Interview Pitch</p>
        <h2 className="mt-1 text-2xl font-black text-slate-950">一分钟项目讲解</h2>
        <p className="mt-4 leading-8 text-slate-700">
          这个项目是我围绕 AI 应用助理和 RAG 应用助理岗位设计的企业制度问答工作台，主要解决员工查制度慢、回答缺少来源、低置信问题容易被误答的问题。项目通过本地制度片段模拟 RAG 流程，对员工问题进行关键词抽取、制度片段检索、置信度判断和结构化回答生成。回答必须展示引用来源，并在证据不足时明确提示人工确认。当前版本是前端 MVP，使用本地规则模拟问答流程，后续可以接入真实大模型 API、向量数据库、企业文档解析和权限控制。
        </p>
      </section>

      <section className="mt-6 rounded-3xl border border-slate-200 bg-[linear-gradient(135deg,#ffffff,#f0fdfa)] p-6 shadow-card">
        <p className="text-sm font-black text-teal-700">AI-assisted Build Process</p>
        <h2 className="mt-1 text-2xl font-black text-slate-950">AI辅助开发流程</h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-5">
          {aiFlow.map((item, index) => (
            <li className="rounded-2xl border border-teal-100 bg-white p-4 shadow-sm" key={item}>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-teal-50 text-sm font-black text-teal-700">0{index + 1}</span>
              <p className="mt-3 text-sm font-bold leading-6 text-slate-700">{item}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  )
}

function PortfolioMetric({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
      <p className="text-sm font-semibold text-slate-300">{label}</p>
      <p className="mt-2 text-3xl font-black text-white">{value}</p>
    </div>
  )
}

function InfoList({ eyebrow, icon, items, title }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
      <div className="flex items-center gap-2 text-sm font-black text-teal-700">
        {icon}
        {eyebrow}
      </div>
      <h2 className="mt-1 text-2xl font-black text-slate-950">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold leading-6 text-slate-700" key={item}>
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}
