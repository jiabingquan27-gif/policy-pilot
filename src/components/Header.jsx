import { BookOpenCheck, Menu, X } from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { key: 'home', label: '首页' },
  { key: 'workbench', label: '知识库工作台' },
  { key: 'documents', label: '制度文档库' },
  { key: 'examples', label: '问答示例' },
  { key: 'about', label: '项目说明' },
]

export default function Header({ currentPage, onNavigate }) {
  const [open, setOpen] = useState(false)

  const navigate = (key) => {
    onNavigate(key)
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/75 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button className="group flex items-center gap-3 text-left" onClick={() => navigate('home')} type="button">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-slate-950 via-blue-900 to-teal-500 text-white shadow-soft transition group-hover:-translate-y-0.5">
            <BookOpenCheck size={22} />
          </span>
          <span>
            <span className="block text-base font-black tracking-tight text-slate-950">PolicyPilot</span>
            <span className="block text-xs font-semibold text-slate-500">企业制度问答助手</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 rounded-full border border-slate-200 bg-slate-50 p-1 lg:flex">
          {navItems.map((item) => (
            <button
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                currentPage === item.key
                  ? 'bg-slate-950 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-white hover:text-slate-950'
              }`}
              key={item.key}
              onClick={() => navigate(item.key)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          aria-label="打开导航"
          className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm lg:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="grid gap-2">
            {navItems.map((item) => (
              <button
                className={`rounded-xl px-4 py-3 text-left text-sm font-bold ${
                  currentPage === item.key ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-700'
                }`}
                key={item.key}
                onClick={() => navigate(item.key)}
                type="button"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  )
}
