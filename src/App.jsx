import { useState } from 'react'
import Header from './components/Header'
import Home from './components/Home'
import KnowledgeWorkbench from './components/KnowledgeWorkbench'
import DocumentLibrary from './components/DocumentLibrary'
import QuestionExamples from './components/QuestionExamples'
import ProjectInfo from './components/ProjectInfo'

function App() {
  const [page, setPage] = useState('home')
  const [example, setExample] = useState({ question: '', policyType: '全部制度' })

  const useExample = (question, policyType) => {
    setExample({ question, policyType })
    setPage('workbench')
  }

  const pages = {
    home: <Home onFillExample={useExample} onNavigate={setPage} />,
    workbench: (
      <KnowledgeWorkbench
        initialPolicyType={example.policyType}
        initialQuestion={example.question}
        key={`${example.question}-${example.policyType}`}
        onUseExample={useExample}
      />
    ),
    documents: <DocumentLibrary />,
    examples: <QuestionExamples onUseExample={useExample} />,
    about: <ProjectInfo />,
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header currentPage={page} onNavigate={setPage} />
      {pages[page]}
    </div>
  )
}

export default App
