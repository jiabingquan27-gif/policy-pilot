import { describe, expect, it } from 'vitest'
import { answerPolicyQuestion, retrievePolicyFragments } from './retrieval'

describe('retrievePolicyFragments', () => {
  it('returns relevant sick leave fragments with high confidence', () => {
    const result = retrievePolicyFragments('病假需要提供什么材料？', '请假制度')

    expect(result.confidence.level).toBe('高')
    expect(result.matches[0].documentTitle).toBe('请假制度')
    expect(result.matches[0].matchedKeywords).toEqual(expect.arrayContaining(['病假']))
  })

  it('fills top three fragments when a scoped policy has enough related clauses', () => {
    const result = retrievePolicyFragments('病假需要提供什么材料？', '请假制度')

    expect(result.matches).toHaveLength(3)
  })

  it('returns low confidence for unrelated questions', () => {
    const result = retrievePolicyFragments('公司附近哪家火锅最好吃？', '全部制度')

    expect(result.confidence.level).toBe('低')
    expect(result.requiresHumanReview).toBe(true)
  })
})

describe('answerPolicyQuestion', () => {
  it('refuses to fabricate when confidence is low', () => {
    const result = answerPolicyQuestion('公司附近哪家火锅最好吃？', '全部制度')

    expect(result.answer.summary).toContain('未检索到明确条款')
    expect(result.answer.humanReviewNote).toContain('HR')
  })
})
