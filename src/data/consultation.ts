import type { ConsultationMessage, ConsultationConversation } from '@/types';

const today = new Date();
const formatTime = (offset: number) => {
  const d = new Date(today.getTime() - offset * 60 * 60 * 1000);
  return d.toISOString();
};

export const mockConversations: ConsultationConversation[] = [
  {
    id: 'conv1',
    title: '第 1 次治疗后恢复咨询',
    lastMessage: '好的，坚持保湿会慢慢改善的～',
    lastTime: '昨天 15:30',
    unread: 0,
    status: 'open'
  },
  {
    id: 'conv2',
    title: '防晒产品选择',
    lastMessage: '可以选择这款纯物理防晒哦',
    lastTime: '6月10日',
    unread: 0,
    status: 'closed'
  }
];

export const mockMessages: ConsultationMessage[] = [
  {
    id: 'm1',
    conversationId: 'conv1',
    sender: 'customer',
    content: '你好，我昨天做完第一次光子，今天脸还是有点红，正常吗？',
    timestamp: formatTime(26)
  },
  {
    id: 'm2',
    conversationId: 'conv1',
    sender: 'advisor',
    content: '您好！术后 24-48 小时轻微泛红是非常正常的现象，请不要担心～ 建议今天继续敷医用修复面膜，用冷水洗脸，避免热水和蒸桑拿哦',
    senderName: '李顾问',
    timestamp: formatTime(25.5)
  },
  {
    id: 'm3',
    conversationId: 'conv1',
    sender: 'customer',
    content: '好的，还有点干燥紧绷，需要天天敷面膜吗？',
    images: ['https://picsum.photos/id/64/200/200'],
    timestamp: formatTime(25)
  },
  {
    id: 'm4',
    conversationId: 'conv1',
    sender: 'advisor',
    content: '前 3 天每天一片是可以的，之后隔天一片就好，避免过度水合。另外记得每次洗完脸 30 秒内就要涂保湿精华锁水哦',
    senderName: '李顾问',
    timestamp: formatTime(24.5)
  },
  {
    id: 'm5',
    conversationId: 'conv1',
    sender: 'customer',
    content: '好的，我知道了，谢谢！',
    timestamp: formatTime(24)
  },
  {
    id: 'm6',
    conversationId: 'conv1',
    sender: 'advisor',
    content: '好的，坚持保湿会慢慢改善的～',
    senderName: '李顾问',
    timestamp: formatTime(23.5)
  }
];
