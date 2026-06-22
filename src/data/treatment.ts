import type { TreatmentInfo, TreatmentSession, CareRecommendation } from '@/types';

const today = new Date();
const formatDate = (d: Date) => d.toISOString().split('T')[0];

const sessions: TreatmentSession[] = [
  {
    id: 's1',
    sessionNumber: 1,
    date: formatDate(new Date(today.getTime() - 28 * 24 * 60 * 60 * 1000)),
    time: '14:00',
    status: 'completed',
    intervalDays: 28,
    avoidSunStart: formatDate(new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)),
    avoidSunEnd: formatDate(new Date(today.getTime() - 20 * 24 * 60 * 60 * 1000)),
    notes: '使用 DPL 光子嫩肤仪，能量 18J，全脸扫描 2 遍'
  },
  {
    id: 's2',
    sessionNumber: 2,
    date: formatDate(new Date(today.getTime() + 0 * 24 * 60 * 60 * 1000)),
    time: '10:30',
    status: 'upcoming',
    intervalDays: 28,
    avoidSunStart: formatDate(new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000)),
    avoidSunEnd: formatDate(new Date(today.getTime() + 10 * 24 * 60 * 60 * 1000))
  },
  {
    id: 's3',
    sessionNumber: 3,
    date: formatDate(new Date(today.getTime() + 28 * 24 * 60 * 60 * 1000)),
    time: '15:00',
    status: 'upcoming',
    intervalDays: 28,
    avoidSunStart: formatDate(new Date(today.getTime() + 26 * 24 * 60 * 60 * 1000)),
    avoidSunEnd: formatDate(new Date(today.getTime() + 38 * 24 * 60 * 60 * 1000))
  },
  {
    id: 's4',
    sessionNumber: 4,
    date: formatDate(new Date(today.getTime() + 56 * 24 * 60 * 60 * 1000)),
    time: '11:00',
    status: 'upcoming',
    intervalDays: 28,
    avoidSunStart: formatDate(new Date(today.getTime() + 54 * 24 * 60 * 60 * 1000)),
    avoidSunEnd: formatDate(new Date(today.getTime() + 66 * 24 * 60 * 60 * 1000))
  },
  {
    id: 's5',
    sessionNumber: 5,
    date: formatDate(new Date(today.getTime() + 84 * 24 * 60 * 60 * 1000)),
    time: '14:30',
    status: 'upcoming',
    intervalDays: 28,
    avoidSunStart: formatDate(new Date(today.getTime() + 82 * 24 * 60 * 60 * 1000)),
    avoidSunEnd: formatDate(new Date(today.getTime() + 94 * 24 * 60 * 60 * 1000))
  },
  {
    id: 's6',
    sessionNumber: 6,
    date: formatDate(new Date(today.getTime() + 112 * 24 * 60 * 60 * 1000)),
    time: '16:00',
    status: 'upcoming',
    intervalDays: 28,
    avoidSunStart: formatDate(new Date(today.getTime() + 110 * 24 * 60 * 60 * 1000)),
    avoidSunEnd: formatDate(new Date(today.getTime() + 122 * 24 * 60 * 60 * 1000))
  }
];

const careRecommendations: CareRecommendation[] = [
  {
    id: 'c1',
    category: 'repair',
    title: '术后修复精华',
    content: '术后 7 天内早晚使用，帮助皮肤屏障修复，可减少泛红持续时间',
    products: ['p1', 'p2']
  },
  {
    id: 'c2',
    category: 'sunblock',
    title: '严格防晒',
    content: 'SPF50+ PA++++，每 2-3 小时补涂一次，避免暴晒。外出佩戴帽子口罩',
    products: ['p3']
  },
  {
    id: 'c3',
    category: 'moisturize',
    title: '加强保湿',
    content: '选择成分简单的保湿面膜，术后前 3 天每天一片，之后隔天一片',
    products: ['p4', 'p5']
  }
];

export const mockTreatment: TreatmentInfo = {
  id: 't001',
  code: 'PHOTON-20260615-X8K2M',
  clinicName: '悦美医疗美容诊所',
  doctorName: '李晓雯 医师',
  totalSessions: 6,
  currentSession: 2,
  phase: 'pre_treatment',
  startDate: formatDate(new Date(today.getTime() - 28 * 24 * 60 * 60 * 1000)),
  sessions,
  careRecommendations
};

export const mockPrepItems = [
  {
    id: 'prep1',
    category: 'clean' as const,
    title: '深度清洁',
    description: '治疗前一天晚上和当天早晨，使用温和洁面产品彻底清洁面部，去除油脂和化妆品残留',
    timeBefore: '48小时'
  },
  {
    id: 'prep2',
    category: 'skincare' as const,
    title: '停用刺激性护肤品',
    description: '暂停使用含 A 酸、果酸、水杨酸、维 A 醇等成分的产品，避免去角质和焕肤类护理',
    timeBefore: '48小时'
  },
  {
    id: 'prep3',
    category: 'rest' as const,
    title: '充足睡眠',
    description: '治疗前 2 天尽量保持每天 7-8 小时睡眠，避免熬夜，身体状态好恢复更快',
    timeBefore: '48小时'
  },
  {
    id: 'prep4',
    category: 'skincare' as const,
    title: '避免暴晒',
    description: '治疗前 1 周避免长时间户外活动暴晒，如有晒伤需推迟治疗时间',
    timeBefore: '1周'
  },
  {
    id: 'prep5',
    category: 'rest' as const,
    title: '饮食清淡',
    description: '治疗前 1 天避免饮酒、辛辣刺激食物，减少皮肤炎症风险',
    timeBefore: '24小时'
  }
];

export const mockRiskItems = [
  {
    id: 'risk1',
    question: '目前是否怀孕或计划怀孕中？',
    description: '孕期不建议进行光电类治疗，如已怀孕请告知前台取消预约',
    confirmed: false
  },
  {
    id: 'risk2',
    question: '近 1 周面部是否有晒伤、脱皮或破损？',
    description: '皮肤屏障受损时进行治疗可能加重刺激',
    confirmed: false
  },
  {
    id: 'risk3',
    question: '近 2 周是否服用过光敏性药物？',
    description: '如四环素类、维 A 酸类、某些降压药等，可能增加皮肤光敏反应',
    confirmed: false
  },
  {
    id: 'risk4',
    question: '是否有光敏感史或疱疹反复发作？',
    description: '有相关病史需提前告知医师评估',
    confirmed: false
  }
];
