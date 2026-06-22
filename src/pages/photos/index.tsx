import React, { useState, useMemo } from 'react';
import { View, Text, Button, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { useTreatment } from '@/store/TreatmentContext';
import { photoAngleGuide } from '@/data/photos';
import type { PhotoRecord } from '@/types';
import styles from './index.module.scss';

type Angle = 'front' | 'left' | 'right';

const PhotosPage: React.FC = () => {
  const { photoRecords, treatment, addPhoto, isBound } = useTreatment();
  const [currentAngle, setCurrentAngle] = useState<Angle>('front');

  const angleLabel = photoAngleGuide.find(g => g.angle === currentAngle)?.label || '正面';

  const filteredPhotos = useMemo(() => {
    return photoRecords.filter(p => p.angle === currentAngle);
  }, [photoRecords, currentAngle]);

  const sessionPhotos = useMemo(() => {
    if (filteredPhotos.length < 2) return null;
    return {
      before: filteredPhotos[filteredPhotos.length - 1],
      after: filteredPhotos[0]
    };
  }, [filteredPhotos]);

  const handleChooseImage = async () => {
    if (!isBound) {
      Taro.showToast({ title: '请先绑定疗程', icon: 'none' });
      return;
    }

    try {
      const res = await Taro.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera']
      });

      const currentSession = treatment?.currentSession || 1;
      const today = new Date().toISOString().split('T')[0];

      const tempPath = res.tempFilePaths[0];
      addPhoto({
        date: today,
        sessionNumber: currentSession,
        angle: currentAngle,
        url: tempPath
      });

      Taro.showToast({ title: '上传成功 ✨', icon: 'success' });
      console.log('[Photos] 照片上传成功', { angle: currentAngle, session: currentSession });
    } catch (e) {
      console.error('[Photos] 选择图片失败', e);
    }
  };

  const buildMockTimeline = (): PhotoRecord[] => {
    return photoRecords.slice(0, 8);
  };

  return (
    <View className={styles.page}>
      <View className={styles.guideCard}>
        <Text className={styles.guideTitle}>📸 拍照小指引</Text>
        <View className={styles.guideRow}>
          {photoAngleGuide.map(guide => (
            <View className={styles.guideItem} key={guide.angle}>
              <Text className={styles.guideEmoji}>{guide.emoji}</Text>
              <Text className={styles.guideLabel}>{guide.label}</Text>
              <Text className={styles.guideDesc}>{guide.description}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.angleTab}>
        {photoAngleGuide.map(guide => (
          <View
            key={guide.angle}
            className={classnames(
              styles.angleTabItem,
              currentAngle === guide.angle && styles.angleTabActive
            )}
            onClick={() => setCurrentAngle(guide.angle)}
          >
            <Text>{guide.emoji} {guide.label}</Text>
          </View>
        ))}
      </View>

      <View>
        <Text className={styles.sectionTitle}>🗂️ {angleLabel}记录</Text>
        <View className={styles.photoGrid}>
          {filteredPhotos.map(photo => (
            <View className={styles.photoCard} key={photo.id}>
              <View className={styles.photoImgWrap}>
                <Image
                  className={styles.photoImg}
                  src={photo.url}
                  mode="aspectFill"
                  onError={(e) => console.error('[Photos] 图片加载失败', e)}
                />
                <Text className={styles.photoTag}>第{photo.sessionNumber}次</Text>
              </View>
              <View className={styles.photoInfo}>
                <Text className={styles.photoDate}>{photo.date.slice(5)}</Text>
                <Text className={styles.photoSession}>
                  {photoAngleGuide.find(g => g.angle === photo.angle)?.label}
                </Text>
              </View>
            </View>
          ))}

          <View className={styles.addPhoto} onClick={handleChooseImage}>
            <Text className={styles.addIcon}>📷</Text>
            <Text className={styles.addText}>添加{angleLabel}</Text>
          </View>
        </View>
      </View>

      {sessionPhotos && (
        <View className={styles.compareSection}>
          <Text className={styles.sectionTitle}>🔍 前后对比</Text>
          <View className={styles.compareCard}>
            <View className={styles.compareRow}>
              <View className={styles.compareItem}>
                <Image
                  className={styles.compareImg}
                  src={sessionPhotos.before.url}
                  mode="aspectFill"
                />
                <Text className={styles.compareLabel}>之前 · {sessionPhotos.before.date.slice(5)}</Text>
              </View>
              <View className={styles.compareItem}>
                <Image
                  className={styles.compareImg}
                  src={sessionPhotos.after.url}
                  mode="aspectFill"
                />
                <Text className={styles.compareLabel}>现在 · {sessionPhotos.after.date.slice(5)}</Text>
              </View>
            </View>
            <Text style={{ fontSize: 24, color: '#86909C', textAlign: 'center' }}>
              坚持记录，慢慢就会看到变化哦 ✨
            </Text>
          </View>
        </View>
      )}

      <View className={styles.timeline}>
        <Text className={styles.sectionTitle}>📅 时间轴记录</Text>
        <View className={styles.timelineList}>
          {buildMockTimeline().map((photo, idx) => (
            <View className={styles.timelineItem} key={photo.id}>
              <View className={styles.timelineDot}>
                <Text>{idx + 1}</Text>
              </View>
              <View className={styles.timelineContent}>
                <Text className={styles.timelineDate}>
                  {photo.date} · 第{photo.sessionNumber}次治疗
                </Text>
                <Text className={styles.timelineDesc}>
                  {photoAngleGuide.find(g => g.angle === photo.angle)?.label}拍摄，光线充足，状态看起来不错～
                </Text>
                <View className={styles.timelineThumb}>
                  <View className={styles.timelineThumbItem}>
                    <Image
                      className={styles.timelineThumbImg}
                      src={photo.url}
                      mode="aspectFill"
                    />
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.bottomBar}>
        <Button className={styles.uploadBtn} onClick={handleChooseImage}>
          📷 上传/拍摄 {angleLabel}
        </Button>
      </View>
    </View>
  );
};

export default PhotosPage;
