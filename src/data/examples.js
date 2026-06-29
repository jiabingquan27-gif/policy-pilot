export const exampleQuestions = [
  {
    id: 'sick-leave',
    question: '病假需要提供什么材料？',
    policyType: '请假制度',
    expectedConfidence: '高',
    ability: '材料要求检索、来源引用、办理提示',
  },
  {
    id: 'taxi',
    question: '出差打车可以报销吗？',
    policyType: '报销制度',
    expectedConfidence: '高',
    ability: '费用场景判断、报销条件说明',
  },
  {
    id: 'late',
    question: '迟到会怎么处理？',
    policyType: '考勤制度',
    expectedConfidence: '高',
    ability: '处罚规则解释、异常复核提示',
  },
  {
    id: 'annual-leave',
    question: '入职多久可以申请年假？',
    policyType: '请假制度',
    expectedConfidence: '中',
    ability: '跨条款理解、申请流程整理',
  },
  {
    id: 'invoice-title',
    question: '报销发票抬头写错了怎么办？',
    policyType: '报销制度',
    expectedConfidence: '高',
    ability: '异常处理建议、财务确认边界',
  },
  {
    id: 'probation-benefit',
    question: '试用期员工可以享受福利吗？',
    policyType: '福利制度',
    expectedConfidence: '高',
    ability: '权益范围说明、限制条件提醒',
  },
]
