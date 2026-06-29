import { describe, expect, it } from 'vitest'
import { answerPolicyQuestion } from './retrieval'
import { buildMarkdownReport } from './exportMarkdown'

describe('buildMarkdownReport', () => {
  it('exports question, answer, citations and human review note', () => {
    const report = answerPolicyQuestion('病假需要提供什么材料？', '请假制度')
    const markdown = buildMarkdownReport(report)

    expect(markdown).toContain('# PolicyPilot 问答报告')
    expect(markdown).toContain('病假需要提供什么材料')
    expect(markdown).toContain('## 结构化回答')
    expect(markdown).toContain('## 引用来源')
    expect(markdown).toContain('人工确认')
  })
})
