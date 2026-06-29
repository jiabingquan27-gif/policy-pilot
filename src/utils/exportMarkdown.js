export function buildMarkdownReport(report) {
  const citations = report.citations?.length
    ? report.citations
        .map(
          (item) =>
            `[${item.index}] 《${item.documentTitle}》${item.sectionTitle}（更新：${item.updatedAt}）\n> ${item.content}`,
        )
        .join('\n\n')
    : '未检索到明确引用来源。'

  return `# PolicyPilot 问答报告

## 问题
${report.question}

## 检索范围
- 制度类型：${report.policyType}
- 置信度：${report.confidence.label}
- 是否建议人工确认：${report.requiresHumanReview ? '是' : '否'}

## 结构化回答

### 简明回答
${report.answer.summary}

### 制度依据
${report.answer.basis.map((item) => `- ${item}`).join('\n')}

### 办理步骤
${report.answer.steps.map((item, index) => `${index + 1}. ${item}`).join('\n')}

### 需要材料
${report.answer.materials.map((item) => `- ${item}`).join('\n')}

### 注意事项
${report.answer.cautions.map((item) => `- ${item}`).join('\n')}

## 引用来源
${citations}

## 人工确认提示
${report.answer.humanReviewNote}

---
当前版本为前端 MVP，使用本地制度片段和规则检索模拟 RAG 问答流程，未接入真实大模型 API 或向量数据库。`
}
