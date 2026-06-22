import React, { useMemo } from 'react';
import { View, Text, Button, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useTreatment } from '@/store/TreatmentContext';
import { emotionOptions } from '@/data/checkin';
import styles from './index.module.scss';

const getEmojiByLevel = (category: 'redness' | 'dryness' | 'stinging', level: number) => {
  return emotionOptions[category]?.[level]?.emoji || '😊';
};

const getLabelByLevel = (category: 'redness' | 'dryness' | 'stinging', level: number) => {
  return emotionOptions[category]?.[level]?.label || '无';
};

const levelColors = ['#81C784', '#FFB74D', '#FF8A65', '#E57373'];

const RecordPage: React.FC = () => {
  const { isBound, checkinRecords, photoRecords, todayCheckin, addCheckin } = useTreatment();

  const stats = useMemo(() => {
    const total = checkinRecords.length;
    let goodDays = 0;
    let avgRedness = 0;
    if (total > 0) {
      checkinRecords.forEach(r => {
        if (Math.max(r.redness, r.dryness, r.stinging) <= 1) goodDays++;
        avgRedness += r.redness;
      });
      avgRedness = Math.round((avgRedness / total) * 10) / 10;
    }
    return { total, goodDays, avgRedness };
  }, [checkinRecords]);

  const handleGoCheckin = () => Taro.navigateTo({ url: '/pages/checkin/index' });
  const handleGoPhotos = () => Taro.navigateTo({ url: '/pages/photos/index' });
  const handleGoReport = () => Taro.navigateTo({ url: '/pages/report/index' });

  if (!isBound) {
    return (
      <View className={styles.page}>
        <View className={styles.emptyState}>
          <Text className={styles.emptyIcon}>📝</Text>
          <Text className={styles.emptyText}>
            {'绑定疗程后即可开始\n记录每天的皮肤恢复状态'}
          </Text>
          <Button
            className={styles.actionBtn}
            style={{ maxWidth: 400, margin: '0 auto' }}
            onClick={() => Taro.navigateTo({ url: '/pages/bind/index' })}
          >
            🔗 绑定疗程码
          </Button>
        </View>
      </View>
    );
  }

  const recentPhotos = photoRecords.slice(0, 6);

  return (
    <View className={styles.page}>
      <View className={styles.headerCard}>
        <View className={styles.statsItem}>
          <Text className={styles.statsNum}>{stats.total}</Text>
          <Text className={styles.statsLabel}>打卡天数</Text>
        </View>
        <View className={styles.divider} />
        <View className={styles.statsItem}>
          <Text className={styles.statsNum}>{stats.goodDays}</Text>
          <Text className={styles.statsLabel}>状态良好</Text>
        </View>
        <View className={styles.divider} />
        <View className={styles.statsItem}>
          <Text className={styles.statsNum}>{stats.avgRedness || '-'}</Text>
          <Text className={styles.statsLabel}>平均泛红</Text>
        </View>
      </View>

      <View className={styles.actionRow}>
        <Button
          className={`${styles.actionBtn} ${styles.btnPink}`}
          onClick={handleGoCheckin}
        >
          <Text>{todayCheckin ? '✅' : '📝'}</Text>
          <Text>{todayCheckin ? '查看今日打卡' : '立即打卡'}</Text>
        </Button>
        <Button
          className={`${styles.actionBtn} ${styles.btnPurple}`}
          onClick={handleGoPhotos}
        >
          <Text>📷</Text>
          <Text>拍照对比</Text>
        </Button>
      </View>

      <View className={styles.photoSection}>
        <View className={styles.sectionTitle}>
          <Text>📸 照片记录</Text>
          <Text className={styles.sectionTitleMore} onClick={handleGoPhotos}>
            对比查看 →
          </Text>
        </View>

        {recentPhotos.length > 0 ? (
          <View className={styles.photoList}>
            {recentPhotos.map(photo => (
              <View className={styles.photoItem} key={photo.id}>
                <View className={styles.photoCard}>
                  <View className={styles.photoImgWrap}>
                    <Image
                      className={styles.photoImg}
                      src={photo.url}
                      mode="aspectFill"
                      onError={(e) => console.error('[Record] 图片加载失败', e)}
                    />
                  </View>
                  <View className={styles.photoInfo}>
                    <Text className={styles.photoDate}>{photo.date.slice(5)}</Text>
                    <Text className={styles.photoSession}>第{photo.sessionNumber}次 · {
                      photo.angle === 'front' ? '正面' : photo.angle === 'left' ? '左侧' : '右侧'
                    }</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View className={styles.emptyState}>
            <Text className={styles.emptyIcon}>📷</Text>
            <Text className={styles.emptyText}>还没有照片记录，按固定角度拍照方便后续对比哦</Text>
          </View>
        )}
      </View>

      <View>
        <View className={styles.sectionTitle}>
          <Text>🗓️ 打卡记录</Text>
          <Text className={styles.sectionTitleMore} onClick={handleGoReport}>
            查看报告 →
          </Text>
        </View>

        {checkinRecords.length > 0 ? (
          <View className={styles.checkinList}>
            {checkinRecords.slice(0, 10).map(record => (
              <View className={styles.checkinCard} key={record.id}>
                <View className={styles.checkinHeader}>
                  <Text className={styles.checkinDate}>
                    {record.date}
                    <Text className={styles.dayBadge}>术后第 {record.daysAfterTreatment} 天</Text>
                  </Text>
                  <View className={styles.checkinStatus}>
                    {record.redness > 1 && (
                      <Text className={styles.statusDot} style={{ background: levelColors[record.redness] + '30', color: levelColors[record.redness] }}>
                        🌸 {getLabelByLevel('redness', record.redness)}
                      </Text>
                    )}
                  </View>
                </View>

                <View className={styles.emotionRow}>
                  <View className={styles.emotionItem}>
                    <Text className={styles.emotionEmoji}>{getEmojiByLevel('redness', record.redness)}</Text>
                    <Text className={styles.emotionLabel}>泛红 {getLabelByLevel('redness', record.redness)}</Text>
                  </View>
                  <View className={styles.emotionItem}>
                    <Text className={styles.emotionEmoji}>{getEmojiByLevel('dryness', record.dryness)}</Text>
                    <Text className={styles.emotionLabel}>干燥 {getLabelByLevel('dryness', record.dryness)}</Text>
                  </View>
                  <View className={styles.emotionItem}>
                    <Text className={styles.emotionEmoji}>{getEmojiByLevel('stinging', record.stinging)}</Text>
                    <Text className={styles.emotionLabel}>刺痛 {getLabelByLevel('stinging', record.stinging)}</Text>
                  </View>
                </View>

                {record.note && (
                  <View className={styles.noteBox}>
                    <Text className={styles.noteText}>💭 {record.note}</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        ) : (
          <View className={styles.emptyState}>
            <Text className={styles.emptyIcon}>✨</Text>
            <Text className={styles.emptyText}>
              {'术后每天花 30 秒打卡\n记录皮肤状态，见证变美过程'}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default RecordPage;
