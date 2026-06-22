import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { useTreatment } from '@/store/TreatmentContext';
import styles from './index.module.scss';

const iconClassMap: Record<string, string> = {
  checkin: styles.iconCheckin,
  photo: styles.iconPhoto,
  consult: styles.iconConsult,
  shop: styles.iconShop,
  prep: styles.iconPrep,
  report: styles.iconReport
};

interface Action {
  key: string;
  label: string;
  emoji: string;
  page: string;
}

const QuickAction: React.FC = () => {
  const { isBound, todayCheckin } = useTreatment();

  const actions: Action[] = [
    { key: 'prep', label: todayCheckin ? '今日已打卡' : '恢复打卡', emoji: todayCheckin ? '✅' : '📝', page: '/pages/checkin/index' },
    { key: 'photo', label: '拍照记录', emoji: '📷', page: '/pages/photos/index' },
    { key: 'consult', label: '咨询顾问', emoji: '💬', page: '/pages/consultation/index' },
    { key: 'shop', label: '护理推荐', emoji: '🧴', page: '/pages/shop/index' },
    { key: 'prep', label: '术前准备', emoji: '📋', page: '/pages/preparation/index' },
    { key: 'report', label: '变化报告', emoji: '📊', page: '/pages/report/index' },
    { key: 'checkin', label: '恢复日历', emoji: '🗓️', page: '/pages/record/index' },
    { key: 'bind', label: isBound ? '疗程详情' : '绑定疗程', emoji: '🔗', page: isBound ? '/pages/calendar/index' : '/pages/bind/index' }
  ];

  const handleAction = (page: string) => {
    if (!isBound && (page === '/pages/checkin/index' || page === '/pages/photos/index' || page === '/pages/report/index')) {
      Taro.showToast({ title: '请先绑定疗程', icon: 'none' });
      Taro.navigateTo({ url: '/pages/bind/index' });
      return;
    }
    Taro.navigateTo({ url: page });
  };

  return (
    <View className={styles.quickActions}>
      {actions.map(action => (
        <View
          key={action.key}
          className={styles.actionItem}
          onClick={() => handleAction(action.page)}
        >
          <View className={classnames(styles.actionIcon, iconClassMap[action.key])}>
            <Text>{action.emoji}</Text>
          </View>
          <Text className={styles.actionLabel}>{action.label}</Text>
        </View>
      ))}
    </View>
  );
};

export default QuickAction;
