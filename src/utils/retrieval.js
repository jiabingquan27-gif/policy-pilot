import { policyDocuments } from '../data/documents'

const stopWords = new Set(['一个', '什么', '怎么', '可以', '需要', '是否', '如果', '公司', '员工', '制度', '多少'])

const synonymGroups = [
  ['病假', '生病', '看病', '就医', '诊断证明', '医院证明', '材料'],
  ['出差', '打车', '出租车', '网约车', '交通', '报销', '行程单'],
  ['迟到', '晚到', '考勤', '异常考勤'],
  ['年假', '休假', '入职多久', '12个月'],
  ['发票', '抬头', '税号', '写错', '重开'],
  ['试用期', '福利', '转正', '社保', '公积金'],
  ['入职', '材料', '身份证', '银行卡', '学历证明', '离职证明'],
]

const domainTerms = [...new Set(synonymGroups.flat())]

export function extractQuestionKeywords(question) {
  const normalized = String(question || '').trim()
  if (!normalized) return []

  const hits = domainTerms.filter((term) => normalized.includes(term))
  const words = normalized
    .replace(/[，。！？、；：,.!?;:（）()《》“”"']/g, ' ')
    .split(/\s+/)
    .map((word) => word.trim())
    .filter((word) => word.length >= 2 && !stopWords.has(word))

  return [...new Set([...hits, ...words])]
}

function expandKeywords(keywords) {
  const expanded = new Set(keywords)
  keywords.forEach((keyword) => {
    synonymGroups.forEach((group) => {
      if (group.some((term) => keyword.includes(term) || term.includes(keyword))) {
        group.forEach((term) => expanded.add(term))
      }
    })
  })
  return [...expanded]
}

function scoreFragment(fragment, expandedKeywords, originalKeywords) {
  const searchable = `${fragment.documentTitle} ${fragment.sectionTitle} ${fragment.content} ${fragment.keywords.join(' ')}`
  const matchedKeywords = expandedKeywords.filter((keyword) => searchable.includes(keyword))
  const originalHits = originalKeywords.filter((keyword) => searchable.includes(keyword)).length
  const keywordHits = fragment.keywords.filter((keyword) =>
    expandedKeywords.some((term) => keyword.includes(term) || term.includes(keyword)),
  ).length
  const score = Math.min(98, Math.round(keywordHits * 18 + originalHits * 16 + matchedKeywords.length * 8))

  return {
    score,
    matchedKeywords: [...new Set(matchedKeywords.slice(0, 8))],
  }
}

export function getConfidence(score) {
  if (score >= 75) {
    return { level: '高', tone: 'high', label: '高置信度', description: '命中文档片段明确，可作为制度问答初步依据。' }
  }
  if (score >= 45) {
    return { level: '中', tone: 'medium', label: '中置信度', description: '存在相关制度依据，但建议结合上下文人工确认。' }
  }
  return { level: '低', tone: 'low', label: '低置信度', description: '未检索到足够明确的制度片段，不应编造答案。' }
}

export function retrievePolicyFragments(question, policyType = '全部制度') {
  const originalKeywords = extractQuestionKeywords(question)
  const expandedKeywords = expandKeywords(originalKeywords)
  const scopedDocuments =
    policyType && policyType !== '全部制度'
      ? policyDocuments.filter((fragment) => fragment.type === policyType)
      : policyDocuments

  const scoredDocuments = scopedDocuments
    .map((fragment) => {
      const scored = scoreFragment(fragment, expandedKeywords, originalKeywords)
      return { ...fragment, ...scored, matchRate: scored.score }
    })

  const positiveMatches = scoredDocuments
    .filter((fragment) => fragment.score > 0)
    .sort((a, b) => b.score - a.score)

  const fallbackMatches =
    policyType !== '全部制度' && positiveMatches.length > 0
      ? scoredDocuments
          .filter((fragment) => fragment.score === 0)
          .map((fragment) => ({
            ...fragment,
            score: 8,
            matchRate: 8,
            matchedKeywords: ['同类制度'],
          }))
      : []

  const matches = [...positiveMatches, ...fallbackMatches].slice(0, 3)

  const topScore = matches[0]?.score ?? 0
  const confidence = getConfidence(topScore)

  return {
    question,
    policyType,
    extractedKeywords: originalKeywords,
    matches,
    topScore,
    confidence,
    requiresHumanReview: confidence.level !== '高',
  }
}

function buildAnswerFromMatches(matches, confidence) {
  if (confidence.level === '低' || matches.length === 0) {
    return {
      summary: '未检索到明确条款，当前版本不应基于猜测给出制度结论。',
      basis: ['未发现与问题高度匹配的制度片段。'],
      steps: ['补充问题背景或选择更具体的制度类型。', '联系人力资源部、直属主管或制度负责人确认。'],
      materials: ['暂无可确认材料清单。'],
      cautions: ['低置信问题需要人工确认，不能直接作为制度执行依据。'],
      humanReviewNote: '建议提交 HR、直属主管或制度负责人进行人工确认。',
    }
  }

  const primary = matches[0]
  const materials = []
  if (primary.content.includes('诊断证明')) materials.push('诊断证明、病假建议单或就诊记录')
  if (primary.content.includes('行程单')) materials.push('行程单、发票和事由说明')
  if (primary.content.includes('发票')) materials.push('发票、费用凭证或情况说明')
  if (primary.content.includes('身份证明')) materials.push('身份证明、银行卡信息、学历证明等入职材料')
  if (materials.length === 0) materials.push('按命中制度条款准备对应证明材料')

  return {
    summary: `根据《${primary.documentTitle}》${primary.sectionTitle}，该问题可以按命中的制度条款处理。${primary.content}`,
    basis: matches.map((item) => `《${item.documentTitle}》${item.sectionTitle}`),
    steps: ['确认问题所属制度类型与适用场景。', '按命中条款准备申请、审批或说明材料。', '在企业系统提交申请，并保留相关证明记录。'],
    materials,
    cautions: [
      confidence.level === '中' ? '当前为中置信度结果，建议人工确认后执行。' : '制度执行以最新正式文件和负责人确认为准。',
      '如实际场景存在特殊情况，应补充说明并提交审批人复核。',
    ],
    humanReviewNote:
      confidence.level === '高'
        ? '当前命中较明确，可作为初步答复；涉及争议或例外情况仍建议人工确认。'
        : '建议由 HR 或制度负责人进行人工复核。',
  }
}

export function answerPolicyQuestion(question, policyType = '全部制度') {
  const retrieval = retrievePolicyFragments(question, policyType)
  const answer = buildAnswerFromMatches(retrieval.matches, retrieval.confidence)

  return {
    ...retrieval,
    answer,
    citations: retrieval.matches.map((item, index) => ({
      index: index + 1,
      documentTitle: item.documentTitle,
      sectionTitle: item.sectionTitle,
      content: item.content,
      updatedAt: item.updatedAt,
    })),
    generatedAt: new Date().toISOString(),
  }
}
