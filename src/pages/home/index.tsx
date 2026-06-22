import React, { useMemo } from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import StatusCard from '@/components/StatusCard';
import QuickAction from '@/components/QuickAction';
import { useTreatment } from '@/store/TreatmentContext';
import { mockPrepItems } from '@/data/treatment';
import { reactionExplanations } from '@/data/checkin';
import styles from './index.module.scss';

const HomePage: React.FC = () => {
  const { isBound, nextSessionDays, todayCheckin, checkinRecords } = useTreatment();

  const today = new Date();
  const greeting = useMemo(() => {
    const h = today.getHours();
    if (h < 6) return '夜深了';
    if (h < 11) return '早上好';
    if (h < 13) return '中午好';
    if (h < 18) return '下午好';
    return '晚上好';
  }, [today]);

  const dateStr = `${today.getMonth() + 1}月${today.getDate()}日 · ${['周日','周一','周二','周三','周四','周五','周六'][today.getDay()]}`;

  const showPrepReminder = isBound && nextSessionDays >= 0 && nextSessionDays <= 2;
  const showCheckinReminder = isBound && !todayCheckin && nextSessionDays < 0 && checkinRecords.length > 0;

  const maxLevel = todayCheckin ? Math.max(todayCheckin.redness, todayCheckin.dryness, todayCheckin.stinging) : -1;
  const todayExplanation = maxLevel >= 0 ? reactionExplanations[maxLevel] : null;

  return (
    <View className={styles.page}>
      <View className={styles.greeting}>
        <View className={styles.greetingTop}>
          <Text className={styles.greetingText}>{greeting}，小仙女 🌸</Text>
        </View>
        <Text className={styles.greetingDate}>{dateStr}</Text>
        <Text className={styles.greetingSub}>
          {isBound ? '今天也要好好呵护肌肤哦，慢慢来，一切都会变好的 ✨' : '欢迎使用光愈陪伴，在这里记录你的变美旅程'}
        </Text>
      </View>

      <StatusCard />

      {showPrepReminder && (
        <View className={styles.reminderCard} style={{ marginTop: 48 }}>
          <Text className={styles.reminderTitle}>
            🌟 {nextSessionDays === 0 ? '今天治疗' : `${nextSessionDays} 天后治疗`}
          </Text>
          <Text className={styles.reminderContent}>
            {nextSessionDays === 0
              ? '到店前记得完成风险确认哦，做好准备才能效果更好～'
              : `请提前做好术前准备：${mockPrepItems.slice(0, 2).map(i => i.title).join('、')}等`}
          </Text>
          <Button className={styles.reminderBtn} onClick={() => Taro.navigateTo({ url: '/pages/preparation/index' })}>
            查看术前准备
          </Button>
        </View>
      )}

      {showCheckinReminder && (
        <View className={styles.reminderCard} style={{ marginTop: 48, background: 'linear-gradient(135deg, #FCE4EC 0%, #F8BBD0 100%)' }}>
          <Text className={styles.reminderTitle} style={{ color: '#C2185B' }}>
            📝 还没打卡哦
          </Text>
          <Text className={styles.reminderContent} style={{ color: '#880E4F', paddingRight: 0 }}>
            花 30 秒记录一下今天的皮肤状态吧，坚持打卡能看到更明显的变化～
          </Text>
          <Button
            className={styles.reminderBtn}
            style={{ color: '#C2185B' }}
            onClick={() => Taro.navigateTo({ url: '/pages/checkin/index' })}
          >
            立即打卡
          </Button>
        </View>
      )}

      <View className={styles.section} style={{ marginTop: 48 }}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>⚡ 快捷功能</Text>
        </View>
        <QuickAction />
      </View>

      {todayExplanation && (
        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>💚 今日状态解读</Text>
          </View>
          <View className={styles.tips}>
            <Text className={styles.tipsTitle}>
              {todayExplanation.title}
            </Text>
            <Text className={styles.tipsText}>
              {todayExplanation.content}
            </Text>
          </View>
        </View>
      )}

      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>📖 护理小贴士</Text>
          <Text
            className={styles.sectionMore}
            onClick={() => Taro.navigateTo({ url: '/pages/shop/index' })}
          >
            查看护理推荐 →
          </Text>
        </View>
        <View className={styles.infoCard}>
          {mockPrepItems.slice(0, 3).map((item, idx) => (
            <View className={styles.infoItem} key={item.id}>
              <View className={styles.infoIcon}>
                <Text>{idx === 0 ? '🧼' : idx === 1 ? '💤' : '☀️'}</Text>
              </View>
              <View className={styles.infoContent}>
                <Text className={styles.infoTitle}>{item.title}</Text>
                <Text className={styles.infoDesc}>{item.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default HomePage;
