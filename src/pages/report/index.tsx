import React from 'react';
import { View, Text, Button, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { useTreatment } from '@/store/TreatmentContext';
import { mockPhotoRecords } from '@/data/photos';
import styles from './index.module.scss';

const improvements = [
  { key: 'redness', name: '泛红改善', value: 65, emoji: '🌸', cls: styles.iconRedness, color: 'linear-gradient(90deg, #F8BBD0 0%, #F06292 100%)' },
  { key: 'spots', name: '色斑淡化', value: 48, emoji: '✨', cls: styles.iconSpots, color: 'linear-gradient(90deg, #FFE0B2 0%, #FFB74D 100%)' },
  { key: 'texture', name: '肤质细腻', value: 72, emoji: '🌿', cls: styles.iconTexture, color: 'linear-gradient(90deg, #B2DFDB 0%, #4DB6AC 100%)' },
  { key: 'brightness', name: '光泽提升', value: 58, emoji: '💫', cls: styles.iconBright, color: 'linear-gradient(90deg, #D1C4E9 0%, #9575CD 100%)' }
];

const advices = [
  {
    idx: '01',
    title: '建议坚持 6 次完整疗程',
    content: '光子嫩肤的效果是累积的，坚持完成 6 次治疗可以获得更稳定更持久的改善。目前你正处于最佳治疗节奏中～',
    badge: styles.badgePrimary
  },
  {
    idx: '02',
    title: '日常护理建议',
    content: '严格防晒是重中之重！SPF50+ PA++++ 每天必涂，配合物理遮阳（帽子、口罩、遮阳伞）。保湿方面可每周使用 2-3 次医用面膜。',
    badge: styles.badgeSecondary
  },
  {
    idx: '03',
    title: '定期维护方案',
    content: '6 次治疗完成后，建议每 2-3 个月做一次维护治疗，可以保持效果并持续改善。具体请咨询你的主治医师。',
    badge: styles.badgeTertiary
  }
];

const ReportPage: React.FC = () => {
  const { treatment, checkinRecords } = useTreatment();

  const beforePhoto = mockPhotoRecords.find(p => p.sessionNumber === 1 && p.angle === 'front');
  const afterPhoto = mockPhotoRecords[mockPhotoRecords.length - 1];

  const totalCheckin = checkinRecords.length;
  const goodDays = checkinRecords.filter(r => Math.max(r.redness, r.dryness, r.stinging) <= 1).length;
  const goodRate = totalCheckin > 0 ? Math.round((goodDays / totalCheckin) * 100) : 0;

  const completedSessions = treatment?.sessions.filter(s => s.status === 'completed').length || 0;
  const totalSessions = treatment?.totalSessions || 6;

  const handleShare = () => {
    Taro.showToast({ title: '分享功能即将上线', icon: 'none' });
    console.log('[Report] 分享报告');
  };

  const handleConsult = () => {
    Taro.navigateTo({ url: '/pages/consultation/index' });
  };

  return (
    <View className={styles.page}>
      <View className={styles.headerCard}>
        <Text className={styles.headerTitle}>✨ 我的变美报告</Text>
        <Text className={styles.headerSub}>
          {treatment?.startDate || '2026-05-25'} 至今 · 共 {completedSessions}/{totalSessions} 次治疗
        </Text>
        <View className={styles.stats}>
          <View className={styles.statItem}>
            <Text className={styles.statNum}>{completedSessions}</Text>
            <Text className={styles.statLabel}>完成治疗</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNum}>{totalCheckin}</Text>
            <Text className={styles.statLabel}>打卡天数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNum}>{goodRate}%</Text>
            <Text className={styles.statLabel}>状态良好率</Text>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>📸 前后对比</Text>
        <View className={styles.card}>
          {(beforePhoto && afterPhoto) && (
            <View className={styles.photoCompare}>
              <View className={styles.compareItem}>
                <Image
                  className={styles.compareImg}
                  src={beforePhoto.url}
                  mode="aspectFill"
                  onError={(e) => console.error('[Report] 图片加载失败', e)}
                />
                <Text className={styles.compareLabel}>之前 · {beforePhoto.date.slice(5)}</Text>
              </View>
              <View className={styles.compareItem}>
                <Image
                  className={styles.compareImg}
                  src={afterPhoto.url}
                  mode="aspectFill"
                />
                <Text className={styles.compareLabel}>现在 · {afterPhoto.date.slice(5)}</Text>
              </View>
            </View>
          )}

          <Text className={styles.sectionTitle} style={{ fontSize: 28, marginTop: 16 }}>📊 改善数据</Text>
          <View className={styles.progressList}>
            {improvements.map(item => (
              <View key={item.key} className={styles.progressItem}>
                <View className={classnames(styles.progressIcon, item.cls)}>
                  <Text>{item.emoji}</Text>
                </View>
                <View className={styles.progressInfo}>
                  <View className={styles.progressHeader}>
                    <Text className={styles.progressName}>{item.name}</Text>
                    <Text className={styles.progressValue}>+{item.value}%</Text>
                  </View>
                  <View className={styles.progressBar}>
                    <View className={styles.progressFill} style={{ width: `${item.value}%`, background: item.color }} />
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View className={styles.summaryCard}>
        <Text className={styles.summaryTitle}>🌷 治疗小结</Text>
        <Text className={styles.summaryText}>
          你的坚持很棒！经过 {completedSessions} 次光子嫩肤治疗，皮肤整体状态有了明显改善。泛红问题改善最为显著，肤质变细腻也很明显。继续保持当前的治疗节奏和日常护理，效果会越来越好的～
        </Text>
        <View className={styles.tagList}>
          <Text className={styles.tag}>🌸 泛红 -65%</Text>
          <Text className={styles.tag}>✨ 色斑 -48%</Text>
          <Text className={styles.tag}>🌿 细腻 +72%</Text>
          <Text className={styles.tag}>💫 光泽 +58%</Text>
        </View>
      </View>

      <View className={styles.adviceSection}>
        <Text className={styles.sectionTitle}>💡 医师建议</Text>
        {advices.map(advice => (
          <View key={advice.idx} className={styles.adviceCard}>
            <View className={styles.adviceHeader}>
              <View className={classnames(styles.adviceBadge, advice.badge)}>
                <Text>{advice.idx}</Text>
              </View>
              <Text className={styles.adviceTitle}>{advice.title}</Text>
            </View>
            <Text className={styles.adviceContent}>{advice.content}</Text>
          </View>
        ))}
      </View>

      <View className={styles.bottomBar}>
        <Button className={styles.btnSecondary} onClick={handleShare}>
          📤 分享
        </Button>
        <Button className={styles.btnPrimary} onClick={handleConsult}>
          💬 咨询医师下一步方案
        </Button>
      </View>
    </View>
  );
};

export default ReportPage;
