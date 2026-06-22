import type { PhotoRecord } from '@/types';

const today = new Date();
const formatDate = (d: Date) => d.toISOString().split('T')[0];

export const mockPhotoRecords: PhotoRecord[] = [
  {
    id: 'ph1',
    date: formatDate(new Date(today.getTime() - 28 * 24 * 60 * 60 * 1000)),
    sessionNumber: 1,
    angle: 'front',
    url: 'https://picsum.photos/id/64/400/500'
  },
  {
    id: 'ph2',
    date: formatDate(new Date(today.getTime() - 28 * 24 * 60 * 60 * 1000)),
    sessionNumber: 1,
    angle: 'left',
    url: 'https://picsum.photos/id/177/400/500'
  },
  {
    id: 'ph3',
    date: formatDate(new Date(today.getTime() - 28 * 24 * 60 * 60 * 1000)),
    sessionNumber: 1,
    angle: 'right',
    url: 'https://picsum.photos/id/338/400/500'
  },
  {
    id: 'ph4',
    date: formatDate(new Date(today.getTime() - 21 * 24 * 60 * 60 * 1000)),
    sessionNumber: 1,
    angle: 'front',
    url: 'https://picsum.photos/id/1027/400/500'
  },
  {
    id: 'ph5',
    date: formatDate(new Date(today.getTime() - 14 * 24 * 60 * 60 * 1000)),
    sessionNumber: 1,
    angle: 'front',
    url: 'https://picsum.photos/id/91/400/500'
  }
];

export const photoAngleGuide = [
  { angle: 'front' as const, label: '正面照', description: '双眼平视镜头，面部完全露出', emoji: '🙂' },
  { angle: 'left' as const, label: '左侧面', description: '向左转 45°，耳朵微露', emoji: '👈' },
  { angle: 'right' as const, label: '右侧面', description: '向右转 45°，耳朵微露', emoji: '👉' }
];
