import React from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import classnames from 'classnames';
import TreatmentCalendar from '@/components/Calendar';
import { useTreatment } from '@/store/TreatmentContext';
import styles from './index.module.scss';

const CalendarPage: React.FC = () => {
  const { treatment, isBound, nextSessionDays } = useTreatment();

  const nextSession = treatment?.sessions.find(s => s.status === 'upcoming');

  const handleGoPrep = () => Taro.navigateTo({ url: '/pages/preparation/index' });
  const handleGoPhotos = () => Taro.navigateTo({ url: '/pages/photos/index' });
  const handleGoBind = () => Taro.navigateTo({ url: '/pages/bind/index' });

  if (!isBound || !treatment) {
    return (
      <View className={styles.page}>
        <View className={styles.emptyState}>
          <Text className={styles.emptyIcon}>🗓️</Text>
          <Text className={styles.emptyText}>
            {'还没有疗程信息\n输入疗程码即可查看完整治疗安排'}
          </Text>
          <Button className={styles.emptyBtn} onClick={handleGoBind}>
            立即绑定疗程码
          </Button>
        </View>
      </View>
    );
  }

  return (
    <View className={styles.page}>
      {nextSession && (
        <View className={styles.upcomingCard}>
          <Text className={styles.upcomingLabel}>
            距离第 {nextSession.sessionNumber} 次治疗还有
          </Text>
          <Text className={styles.upcomingTitle}>
            {nextSessionDays === 0 ? '今天 🎉' : `${nextSessionDays} 天`}
          </Text>
          <Text className={styles.upcomingSub}>
            {nextSession.date} {nextSession.time} · {treatment.clinicName}
          </Text>
          <View className={styles.upcomingBtns}>
            <Button className={styles.btnSecondary} onClick={handleGoPhotos}>
              📷 拍照记录
            </Button>
            <Button className={styles.btnPrimary} onClick={handleGoPrep}>
              📋 术前准备
            </Button>
          </View>
        </View>
      )}

      <Text className={styles.sectionTitle}>📅 月历视图</Text>
      <TreatmentCalendar />

      <View className={styles.sessionsList}>
        <Text className={styles.sectionTitle}>📋 全部治疗安排</Text>

        {treatment.sessions.map(session => (
          <View key={session.id}>
            <View className={styles.sessionCard}>
              <View className={styles.sessionNum}>
                <Text className={styles.numText}>{session.sessionNumber}</Text>
                <Text className={styles.numLabel}>次</Text>
              </View>
              <View className={styles.sessionInfo}>
                <View className={styles.sessionDate}>
                  <Text>{session.date}</Text>
                  <Text
                    className={classnames(styles.statusTag,
                      session.status === 'completed' ? styles.statusDone : styles.statusUpcoming
                    )}
                  >
                    {session.status === 'completed' ? '已完成' : '待治疗'}
                  </Text>
                </View>
                <View className={styles.sessionDetail}>
                  <Text>⏰ {session.time}</Text>
                  <Text>📍 {treatment.clinicName}</Text>
                </View>
                {session.status === 'completed' && session.notes && (
                  <View className={styles.sessionDetail} style={{ marginTop: 8, color: '#86909C' }}>
                    <Text>💡 {session.notes}</Text>
                  </View>
                )}
              </View>
            </View>

            {session.status === 'upcoming' && (
              <View className={styles.sunAlert}>
                <Text className={styles.sunIcon}>☀️</Text>
                <Text className={styles.sunText}>
                  {session.avoidSunStart} 至 {session.avoidSunEnd} 期间
                  请注意严格防晒，避免长时间户外活动暴晒
                </Text>
              </View>
            )}
          </View>
        ))}
      </View>
    </View>
  );
};

export default CalendarPage;
