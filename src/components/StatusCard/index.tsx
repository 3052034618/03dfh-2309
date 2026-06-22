import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import { useTreatment } from '@/store/TreatmentContext';
import styles from './index.module.scss';

const statusMap = {
  not_bound: { text: '未绑定疗程', cls: styles.statusPre },
  pre_treatment: { text: '术前准备中', cls: styles.statusPre },
  waiting: { text: '等待治疗', cls: styles.statusWait },
  treatment_day: { text: '今天治疗', cls: styles.statusToday },
  recovering: { text: '恢复期中', cls: styles.statusRecover },
  completed: { text: '疗程完成', cls: styles.statusDone }
};

const StatusCard: React.FC = () => {
  const { treatment, nextSessionDays } = useTreatment();

  if (!treatment) {
    return (
      <View className={styles.card}>
        <View className={styles.header}>
          <Text className={styles.title}>我的疗程</Text>
        </View>
        <View className={styles.content}>
          <View className={styles.sessionInfo}>
            <View className={styles.sessionNumber}>
              <Text className={styles.sessionCurrent}>-</Text>
              <Text className={styles.sessionTotal}>/ -</Text>
            </View>
            <View className={styles.sessionText}>
              <Text className={styles.sessionTitle}>尚未绑定疗程</Text>
              <Text className={styles.sessionSubtitle}>请输入机构提供的疗程码开始使用</Text>
            </View>
          </View>
        </View>
      </View>
    );
  }

  const status = statusMap[treatment.phase] || statusMap.waiting;
  const progress = Math.round((treatment.currentSession / treatment.totalSessions) * 100);
  const nextSession = treatment.sessions.find(s => s.status === 'upcoming');

  return (
    <View className={styles.card}>
      <View className={styles.header}>
        <Text className={styles.title}>我的疗程</Text>
        <View className={classnames(styles.statusBadge, status.cls)}>
          <Text>{status.text}</Text>
        </View>
      </View>

      <View className={styles.content}>
        <View className={styles.sessionInfo}>
          <View className={styles.sessionNumber}>
            <Text className={styles.sessionCurrent}>{treatment.currentSession}</Text>
            <Text className={styles.sessionTotal}>/ {treatment.totalSessions}</Text>
          </View>
          <View className={styles.sessionText}>
            <Text className={styles.sessionTitle}>{treatment.clinicName}</Text>
            <Text className={styles.sessionSubtitle}>{treatment.doctorName} · 光子嫩肤</Text>
          </View>
        </View>

        <View className={styles.progressWrap}>
          <View className={styles.progressBar}>
            <View className={styles.progressFill} style={{ width: `${progress}%` }} />
          </View>
          <View className={styles.progressLabel}>
            <Text>疗程进度</Text>
            <Text>{progress}% 已完成</Text>
          </View>
        </View>
      </View>

      {nextSession && (
        <View className={styles.reminderBox}>
          <Text className={styles.reminderIcon}>🗓️</Text>
          <View className={styles.reminderText}>
            <Text className={styles.reminderTitle}>
              {nextSessionDays === 0 ? '今天' : `${nextSessionDays} 天后`} · 第 {nextSession.sessionNumber} 次治疗
            </Text>
            <Text>{nextSession.date} {nextSession.time} · 记得做好术前准备哦</Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default StatusCard;
