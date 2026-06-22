// ============================================
// 光子嫩肤陪伴 App 全局类型定义
// ============================================

// 疗程阶段
export type TreatmentPhase = 'not_bound' | 'pre_treatment' | 'waiting' | 'treatment_day' | 'recovering' | 'completed';

// 皮肤状态等级 0-3
export type SkinLevel = 0 | 1 | 2 | 3;

// 疗程信息
export interface TreatmentInfo {
  id: string;
  code: string;
  clinicName: string;
  doctorName: string;
  totalSessions: number;
  currentSession: number;
  phase: TreatmentPhase;
  startDate: string;
  sessions: TreatmentSession[];
  careRecommendations: CareRecommendation[];
}

// 单次治疗记录
export interface TreatmentSession {
  id: string;
  sessionNumber: number;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  intervalDays: number;
  avoidSunStart: string;
  avoidSunEnd: string;
  notes?: string;
}

// 恢复打卡记录
export interface CheckinRecord {
  id: string;
  date: string;
  sessionId: string;
  daysAfterTreatment: number;
  redness: SkinLevel;
  dryness: SkinLevel;
  stinging: SkinLevel;
  note?: string;
  photos: string[];
}

// 表情选项
export interface EmotionOption {
  level: SkinLevel;
  label: string;
  emoji: string;
  color: string;
  bgColor: string;
}

// 术前准备项
export interface PrepItem {
  id: string;
  category: 'clean' | 'skincare' | 'rest' | 'risk';
  title: string;
  description: string;
  timeBefore: string;
  isRisk?: boolean;
}

// 风险确认项
export interface RiskCheckItem {
  id: string;
  question: string;
  description?: string;
  confirmed: boolean;
}

// 照片记录
export interface PhotoRecord {
  id: string;
  date: string;
  sessionNumber: number;
  angle: 'front' | 'left' | 'right';
  url: string;
}

// 咨询消息
export interface ConsultationMessage {
  id: string;
  conversationId: string;
  sender: 'customer' | 'advisor';
  content: string;
  images?: string[];
  timestamp: string;
  senderName?: string;
}

// 咨询会话
export interface ConsultationConversation {
  id: string;
  title: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
  status: 'open' | 'closed';
}

// 护理产品
export interface CareProduct {
  id: string;
  name: string;
  category: 'repair' | 'sunblock' | 'moisturize';
  brand: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  recommended: boolean;
  tags: string[];
  doctorNote?: string;
}

// 护理建议
export interface CareRecommendation {
  id: string;
  category: 'repair' | 'sunblock' | 'moisturize';
  title: string;
  content: string;
  products?: string[];
}

// 变化报告
export interface ChangeReport {
  id: string;
  treatmentId: string;
  totalSessions: number;
  startDate: string;
  endDate: string;
  skinImprovement: {
    redness: number;
    spots: number;
    texture: number;
    brightness: number;
  };
  checkinSummary: {
    totalDays: number;
    avgRedness: number;
    avgDryness: number;
    avgStinging: number;
  };
  photoComparison: {
    before: string;
    after: string;
  };
  recommendations: string[];
  suggestContinue: boolean;
}

// 快捷操作项
export interface QuickActionItem {
  key: string;
  label: string;
  emoji: string;
  bgColor: string;
  page?: string;
}
