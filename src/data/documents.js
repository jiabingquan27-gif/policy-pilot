export const policyTypes = [
  '全部制度',
  '员工手册',
  '请假制度',
  '报销制度',
  '考勤制度',
  '福利制度',
  '入职流程',
]

export const policyDocuments = [
  {
    id: 'leave-1',
    type: '请假制度',
    documentTitle: '请假制度',
    sectionTitle: '3.2 病假申请材料',
    content:
      '员工申请病假应在系统提交病假申请，并上传二级及以上医院或社区卫生服务中心出具的诊断证明、病假建议单或就诊记录。连续病假超过 3 个工作日时，应补充病历或复诊材料。',
    keywords: ['病假', '材料', '诊断证明', '病假建议单', '就诊记录', '医院证明'],
    updatedAt: '2026-05-18',
  },
  {
    id: 'leave-2',
    type: '请假制度',
    documentTitle: '请假制度',
    sectionTitle: '3.4 年假申请规则',
    content:
      '员工入职满 12 个月后可申请年假。年假需至少提前 3 个工作日在系统提交申请，经直属主管审批后生效。跨部门关键岗位需同步报备部门负责人。',
    keywords: ['年假', '入职', '12个月', '提前申请', '主管审批'],
    updatedAt: '2026-05-18',
  },
  {
    id: 'leave-3',
    type: '请假制度',
    documentTitle: '请假制度',
    sectionTitle: '3.6 事假与调休',
    content:
      '事假应优先使用调休余额。员工申请事假需说明请假原因、开始时间和结束时间，半天以内由直属主管审批，超过 2 天需部门负责人复核。',
    keywords: ['事假', '调休', '请假原因', '审批', '部门负责人'],
    updatedAt: '2026-05-18',
  },
  {
    id: 'leave-4',
    type: '请假制度',
    documentTitle: '请假制度',
    sectionTitle: '3.8 请假补提与销假',
    content:
      '因突发疾病或紧急事项无法提前申请的，员工应在返岗后 1 个工作日内补提交请假单。提前返岗的，应在系统发起销假，确保考勤记录一致。',
    keywords: ['补提', '销假', '返岗', '突发疾病', '考勤记录'],
    updatedAt: '2026-05-18',
  },
  {
    id: 'expense-1',
    type: '报销制度',
    documentTitle: '费用报销制度',
    sectionTitle: '4.1 差旅交通报销',
    content:
      '员工因公出差发生的出租车、网约车费用可以报销，但需关联已审批的出差申请，并提交行程单、发票和事由说明。非工作时间或非出差路线产生的费用需补充说明。',
    keywords: ['出差', '打车', '出租车', '网约车', '交通', '报销', '行程单'],
    updatedAt: '2026-04-30',
  },
  {
    id: 'expense-2',
    type: '报销制度',
    documentTitle: '费用报销制度',
    sectionTitle: '4.3 发票抬头与税号',
    content:
      '报销发票抬头应与公司全称一致，并包含正确税号。发票抬头写错时原则上需联系开票方重开；无法重开的，应提交情况说明并由财务负责人判断是否可例外处理。',
    keywords: ['发票', '抬头', '税号', '写错', '重开', '财务'],
    updatedAt: '2026-04-30',
  },
  {
    id: 'expense-3',
    type: '报销制度',
    documentTitle: '费用报销制度',
    sectionTitle: '4.5 报销时效',
    content:
      '费用报销应在费用发生后 30 个自然日内提交。跨季度费用原则上不得延后报销，特殊情况需由部门负责人和财务共同确认。',
    keywords: ['报销时效', '30天', '跨季度', '费用发生', '财务确认'],
    updatedAt: '2026-04-30',
  },
  {
    id: 'expense-4',
    type: '报销制度',
    documentTitle: '费用报销制度',
    sectionTitle: '4.7 招待与餐饮费用',
    content:
      '业务招待和餐饮费用需提前完成预算申请。报销时应提交消费发票、消费明细、参与人员和业务背景说明，个人聚餐不得以业务招待名义报销。',
    keywords: ['餐饮', '招待', '预算申请', '消费明细', '参与人员'],
    updatedAt: '2026-04-30',
  },
  {
    id: 'attendance-1',
    type: '考勤制度',
    documentTitle: '考勤管理制度',
    sectionTitle: '2.1 迟到处理',
    content:
      '员工晚于规定上班时间 10 分钟以内记录为轻微迟到，月度累计超过 3 次需参加直属主管沟通。迟到超过 30 分钟按半天异常考勤处理，特殊交通或突发情况可提交证明申请复核。',
    keywords: ['迟到', '10分钟', '30分钟', '异常考勤', '复核'],
    updatedAt: '2026-03-26',
  },
  {
    id: 'attendance-2',
    type: '考勤制度',
    documentTitle: '考勤管理制度',
    sectionTitle: '2.3 漏打卡补卡',
    content:
      '员工漏打卡应在 2 个工作日内提交补卡申请，并说明原因。每月补卡次数超过 3 次时，系统将提示主管进行考勤习惯提醒。',
    keywords: ['漏打卡', '补卡', '2个工作日', '主管提醒'],
    updatedAt: '2026-03-26',
  },
  {
    id: 'attendance-3',
    type: '考勤制度',
    documentTitle: '考勤管理制度',
    sectionTitle: '2.5 外勤签到',
    content:
      '外勤员工应使用移动端签到并上传客户拜访、会议或项目现场相关记录。无法定位时需补充现场照片或会议纪要作为证明。',
    keywords: ['外勤', '签到', '定位', '客户拜访', '会议纪要'],
    updatedAt: '2026-03-26',
  },
  {
    id: 'attendance-4',
    type: '考勤制度',
    documentTitle: '考勤管理制度',
    sectionTitle: '2.7 加班与调休',
    content:
      '加班应提前提交申请并说明工作事项。经审批的加班可按制度换算调休，调休有效期为 6 个月，逾期未使用需由部门统一复核。',
    keywords: ['加班', '调休', '提前申请', '6个月', '审批'],
    updatedAt: '2026-03-26',
  },
  {
    id: 'benefit-1',
    type: '福利制度',
    documentTitle: '员工福利制度',
    sectionTitle: '5.1 试用期福利',
    content:
      '试用期员工享受法定社保、公积金、节日关怀和办公福利。年度体检、补充商业保险等部分福利在转正后生效，具体以当年福利通知为准。',
    keywords: ['试用期', '福利', '社保', '公积金', '节日关怀', '转正'],
    updatedAt: '2026-02-16',
  },
  {
    id: 'benefit-2',
    type: '福利制度',
    documentTitle: '员工福利制度',
    sectionTitle: '5.3 年度体检',
    content:
      '年度体检面向转正员工开放，由人力资源部统一发布预约通知。员工需在指定周期内选择体检机构，逾期未预约视为自动放弃。',
    keywords: ['体检', '转正员工', '预约', '人力资源部'],
    updatedAt: '2026-02-16',
  },
  {
    id: 'benefit-3',
    type: '福利制度',
    documentTitle: '员工福利制度',
    sectionTitle: '5.5 学习津贴',
    content:
      '员工可申请与岗位能力相关的学习津贴。申请需提交课程介绍、费用凭证和学习计划，经主管确认与岗位相关后进入报销流程。',
    keywords: ['学习津贴', '课程', '费用凭证', '学习计划', '岗位相关'],
    updatedAt: '2026-02-16',
  },
  {
    id: 'benefit-4',
    type: '福利制度',
    documentTitle: '员工福利制度',
    sectionTitle: '5.7 节日福利',
    content:
      '节日福利由公司根据年度预算统一安排，覆盖在职员工。离职交接期员工是否参与发放，以福利发布日的在职状态为准。',
    keywords: ['节日福利', '年度预算', '在职员工', '离职交接'],
    updatedAt: '2026-02-16',
  },
  {
    id: 'onboarding-1',
    type: '入职流程',
    documentTitle: '入职流程指引',
    sectionTitle: '1.1 入职材料清单',
    content:
      '新员工入职需提交身份证明、银行卡信息、学历证明、离职证明或上一段工作结束说明，以及紧急联系人信息。特殊岗位还需补充资质证书。',
    keywords: ['入职', '材料', '身份证', '银行卡', '学历证明', '离职证明'],
    updatedAt: '2026-06-02',
  },
  {
    id: 'onboarding-2',
    type: '入职流程',
    documentTitle: '入职流程指引',
    sectionTitle: '1.3 试用期目标',
    content:
      '员工入职后 7 个工作日内，直属主管应与员工确认试用期目标、关键交付物和沟通节奏。试用期评估以目标达成和岗位胜任力为主要依据。',
    keywords: ['试用期', '目标', '7个工作日', '关键交付物', '胜任力'],
    updatedAt: '2026-06-02',
  },
  {
    id: 'onboarding-3',
    type: '入职流程',
    documentTitle: '入职流程指引',
    sectionTitle: '1.5 系统账号开通',
    content:
      '新员工系统账号由 IT 在入职当天开通。员工需完成密码重置、多因素验证和信息安全学习，方可访问企业邮箱、协作平台和知识库。',
    keywords: ['系统账号', 'IT', '邮箱', '知识库', '信息安全'],
    updatedAt: '2026-06-02',
  },
  {
    id: 'onboarding-4',
    type: '入职流程',
    documentTitle: '入职流程指引',
    sectionTitle: '1.7 入职培训',
    content:
      '入职培训包含企业文化、制度学习、信息安全、财务报销和部门业务介绍。员工应在入职后 10 个工作日内完成线上制度测验。',
    keywords: ['入职培训', '企业文化', '制度学习', '信息安全', '制度测验'],
    updatedAt: '2026-06-02',
  },
  {
    id: 'handbook-1',
    type: '员工手册',
    documentTitle: '员工手册',
    sectionTitle: '1.1 行为准则',
    content:
      '员工应遵守诚信、尊重、协作和信息保密原则。涉及客户数据、商业计划或内部制度的内容，不得在未经授权的公开渠道传播。',
    keywords: ['行为准则', '诚信', '协作', '信息保密', '客户数据'],
    updatedAt: '2026-01-12',
  },
  {
    id: 'handbook-2',
    type: '员工手册',
    documentTitle: '员工手册',
    sectionTitle: '1.4 绩效沟通',
    content:
      '绩效沟通按季度进行，包含目标回顾、关键成果、待改进事项和下一周期计划。员工可在系统中补充自评材料。',
    keywords: ['绩效', '季度', '目标回顾', '自评', '改进事项'],
    updatedAt: '2026-01-12',
  },
  {
    id: 'handbook-3',
    type: '员工手册',
    documentTitle: '员工手册',
    sectionTitle: '1.6 保密与合规',
    content:
      '员工离岗、转岗或参与外部合作时，应遵守保密协议和数据使用规范。任何制度解释存在争议时，以人力资源部和法务的书面确认为准。',
    keywords: ['保密', '合规', '法务', '制度解释', '书面确认'],
    updatedAt: '2026-01-12',
  },
  {
    id: 'handbook-4',
    type: '员工手册',
    documentTitle: '员工手册',
    sectionTitle: '1.8 沟通与申诉',
    content:
      '员工对制度执行结果存在疑问时，可先与直属主管沟通；仍无法解决的，可向人力资源部提交申诉材料，并在 5 个工作日内获得受理反馈。',
    keywords: ['申诉', '主管沟通', '人力资源部', '受理反馈', '5个工作日'],
    updatedAt: '2026-01-12',
  },
]

export const documentSummaries = policyTypes
  .filter((type) => type !== '全部制度')
  .map((type) => {
    const fragments = policyDocuments.filter((item) => item.type === type)
    return {
      type,
      title: fragments[0]?.documentTitle ?? type,
      clauseCount: fragments.length,
      updatedAt: fragments[0]?.updatedAt ?? '',
      coveredQuestions: [...new Set(fragments.flatMap((item) => item.keywords).slice(0, 6))],
      sampleFragments: fragments.slice(0, 2),
    }
  })
