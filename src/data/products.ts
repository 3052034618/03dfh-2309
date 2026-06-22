import type { CareProduct } from '@/types';

export const mockProducts: CareProduct[] = [
  {
    id: 'p1',
    name: '修复精华液',
    category: 'repair',
    brand: '悦肤美',
    description: '含神经酰胺和角鲨烷，快速修复皮肤屏障，术后专用',
    price: 298,
    originalPrice: 398,
    image: 'https://picsum.photos/id/225/300/300',
    recommended: true,
    tags: ['医生推荐', '术后专用', '第7天内必备'],
    doctorNote: '李医师：术后立即开始使用，早晚各 3 滴'
  },
  {
    id: 'p2',
    name: '医用冷敷贴面膜',
    category: 'repair',
    brand: '肤康乐',
    description: '械字号医用面膜，无香精防腐剂，即刻舒缓退红',
    price: 198,
    originalPrice: 258,
    image: 'https://picsum.photos/id/230/300/300',
    recommended: true,
    tags: ['械字号', '医生推荐', '退红舒缓'],
    doctorNote: '术后前 3 天每天一片'
  },
  {
    id: 'p3',
    name: '纯物理防晒霜 SPF50+',
    category: 'sunblock',
    brand: '悦肤美',
    description: '氧化锌+二氧化钛配方，术后敏感肌可用，不泛白',
    price: 168,
    image: 'https://picsum.photos/id/250/300/300',
    recommended: true,
    tags: ['物理防晒', '敏感肌可用', '不闷痘']
  },
  {
    id: 'p4',
    name: '透明质酸保湿精华',
    category: 'moisturize',
    brand: '润颜',
    description: '大中小分子玻尿酸复配，补水同时锁水',
    price: 158,
    originalPrice: 198,
    image: 'https://picsum.photos/id/582/300/300',
    recommended: true,
    tags: ['深层补水', '温和不刺激']
  },
  {
    id: 'p5',
    name: '修护保湿面霜',
    category: 'moisturize',
    brand: '肤康乐',
    description: '含积雪草和泛酰醇，持久保湿同时修护',
    price: 228,
    image: 'https://picsum.photos/id/598/300/300',
    recommended: false,
    tags: ['持久锁水', '积雪草修护']
  },
  {
    id: 'p6',
    name: '温和氨基酸洁面乳',
    category: 'repair',
    brand: '润颜',
    description: '弱酸性氨基酸配方，不破坏皮脂膜',
    price: 88,
    image: 'https://picsum.photos/id/103/300/300',
    recommended: false,
    tags: ['氨基酸', '温和清洁']
  }
];

export const categoryConfig = [
  { key: 'all', label: '全部推荐', emoji: '💝' },
  { key: 'repair', label: '修复', emoji: '🩹' },
  { key: 'sunblock', label: '防晒', emoji: '🧴' },
  { key: 'moisturize', label: '保湿', emoji: '💧' }
];
