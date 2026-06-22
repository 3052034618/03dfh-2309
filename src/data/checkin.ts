import type { CheckinRecord, EmotionOption } from '@/types';

const today = new Date();
const formatDate = (d: Date) => d.toISOString().split('T')[0];

export const emotionOptions: Record<'redness' | 'dryness' | 'stinging', EmotionOption[]> = {
  redness: [
    { level: 0, label: '没有泛红', emoji: '😊', color: '#81C784', bgColor: '#C8E6C9' },
    { level: 1, label: '轻微泛红', emoji: '🙂', color: '#FFB74D', bgColor: '#FFE0B2' },
    { level: 2, label: '明显泛红', emoji: '😕', color: '#FF8A65', bgColor: '#FFCCBC' },
    { level: 3, label: '严重泛红', emoji: '😟', color: '#E57373', bgColor: '#FFCDD2' }
  ],
  dryness: [
    { level: 0, label: '水润', emoji: '💧', color: '#64B5F6', bgColor: '#BBDEFB' },
    { level: 1, label: '略干', emoji: '🌤️', color: '#FFB74D', bgColor: '#FFE0B2' },
    { level: 2, label: '紧绷', emoji: '🏜️', color: '#FF8A65', bgColor: '#FFCCBC' },
    { level: 3, label: '脱屑', emoji: '⚠️', color: '#E57373', bgColor: '#FFCDD2' }
  ],
  stinging: [
    { level: 0, label: '无不适', emoji: '😊', color: '#81C784', bgColor: '#C8E6C9' },
    { level: 1, label: '微痒', emoji: '🙂', color: '#FFB74D', bgColor: '#FFE0B2' },
    { level: 2, label: '刺痛', emoji: '😕', color: '#FF8A65', bgColor: '#FFCCBC' },
    { level: 3, label: '灼痛', emoji: '😣', color: '#E57373', bgColor: '#FFCDD2' }
  ]
};

export const mockCheckinRecords: CheckinRecord[] = [
  {
    id: 'chk1',
    date: formatDate(new Date(today.getTime() - 27 * 24 * 60 * 60 * 1000)),
    sessionId: 's1',
    daysAfterTreatment: 1,
    redness: 1,
    dryness: 2,
    stinging: 1,
    note: '脸部有点热热的，敷了医用面膜后好多了',
    photos: []
  },
  {
    id: 'chk2',
    date: formatDate(new Date(today.getTime() - 26 * 24 * 60 * 60 * 1000)),
    sessionId: 's1',
    daysAfterTreatment: 2,
    redness: 1,
    dryness: 1,
    stinging: 0,
    note: '泛红减轻了很多，继续补水',
    photos: []
  },
  {
    id: 'chk3',
    date: formatDate(new Date(today.getTime() - 25 * 24 * 60 * 60 * 1000)),
    sessionId: 's1',
    daysAfterTreatment: 3,
    redness: 0,
    dryness: 1,
    stinging: 0,
    photos: []
  },
  {
    id: 'chk4',
    date: formatDate(new Date(today.getTime() - 24 * 24 * 60 * 60 * 1000)),
    sessionId: 's1',
    daysAfterTreatment: 4,
    redness: 0,
    dryness: 0,
    stinging: 0,
    note: '感觉皮肤变细腻了！',
    photos: []
  },
  {
    id: 'chk5',
    date: formatDate(new Date(today.getTime() - 23 * 24 * 60 * 60 * 1000)),
    sessionId: 's1',
    daysAfterTreatment: 5,
    redness: 0,
    dryness: 0,
    stinging: 0,
    photos: []
  },
  {
    id: 'chk6',
    date: formatDate(new Date(today.getTime() - 22 * 24 * 60 * 60 * 1000)),
    sessionId: 's1',
    daysAfterTreatment: 6,
    redness: 0,
    dryness: 0,
    stinging: 0,
    photos: []
  },
  {
    id: 'chk7',
    date: formatDate(new Date(today.getTime() - 21 * 24 * 60 * 60 * 1000)),
    sessionId: 's1',
    daysAfterTreatment: 7,
    redness: 0,
    dryness: 0,
    stinging: 0,
    note: '一周打卡完成，状态很好',
    photos: []
  }
];

export const reactionExplanations = [
  {
    level: 0,
    title: '状态很棒',
    content: '你的皮肤耐受度很好，继续保持日常保湿和防晒就好啦～',
    color: '#81C784'
  },
  {
    level: 1,
    title: '这是正常反应',
    content: '轻微泛红是光子治疗后非常常见的现象，一般 24-48 小时会自然消退。建议多敷补水面膜，避免热水洗脸。',
    color: '#FFB74D'
  },
  {
    level: 2,
    title: '需要多注意护理',
    content: '皮肤处于敏感期，建议只用温和洁面，每天 2 次修复精华，避免化妆和高温环境。如果持续加重超过 3 天，请联系顾问。',
    color: '#FF8A65'
  },
  {
    level: 3,
    title: '建议联系顾问',
    content: '你的皮肤反应比较明显，建议立即联系机构顾问进行专业评估，不要自行用药。可先进行冷喷舒缓。',
    color: '#E57373'
  }
];
