import React from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { useTreatment } from '@/store/TreatmentContext';
import styles from './index.module.scss';

interface MenuItemData {
  icon: string;
  iconBg: string;
  name: string;
  desc: string;
  page: string;
  badge?: string;
}

const MinePage: React.FC = () => {
  const { treatment, isBound, checkinRecords, photoRecords } = useTreatment();

  const progress = treatment
    ? Math.round((treatment.currentSession / treatment.totalSessions) * 100)
    : 0;

  const treatmentMenu: MenuItemData[] = [
    {
      icon: '🔗',
      iconBg: styles.iconPurple,
      name: isBound ? '疗程码详情' : '绑定疗程码',
      desc: isBound ? '查看疗程码信息' : '输入机构提供的疗程码',
      page: '/pages/bind/index'
    },
    {
      icon: '📋',
      iconBg: styles.iconPink,
      name: '术前准备',
      desc: '术前注意事项与风险确认',
      page: '/pages/preparation/index'
    },
    {
      icon: '📊',
      iconBg: styles.iconTeal,
      name: '变化报告',
      desc: '查看疗程总结与建议',
      page: '/pages/report/index'
    },
    {
      icon: '🧴',
      iconBg: styles.iconAmber,
      name: '护理商城',
      desc: '医生推荐修复产品',
      page: '/pages/shop/index',
      badge: '精选'
    }
  ];

  const serviceMenu: MenuItemData[] = [
    {
      icon: '💬',
      iconBg: styles.iconBlue,
      name: '问题咨询',
      desc: '联系机构专属顾问',
      page: '/pages/consultation/index'
    },
    {
      icon: '📝',
      iconBg: styles.iconGreen,
      name: '恢复打卡',
      desc: '记录皮肤恢复情况',
      page: '/pages/checkin/index'
    },
    {
      icon: '📷',
      iconBg: styles.iconOrange,
      name: '照片对比',
      desc: '固定角度拍摄与对比',
      page: '/pages/photos/index'
    }
  ];

  const handleNav = (page: string) => {
    Taro.navigateTo({ url: page });
  };

  const renderMenuItem = (item: MenuItemData) => (
    <View
      key={item.name}
      className={styles.menuItem}
      onClick={() => handleNav(item.page)}
    >
      <View className={classnames(styles.menuIcon, item.iconBg)}>
        <Text>{item.icon}</Text>
      </View>
      <View className={styles.menuText}>
        <Text className={styles.menuName}>{item.name}</Text>
        <Text className={styles.menuDesc}>{item.desc}</Text>
      </View>
      {item.badge && <Text className={styles.menuBadge}>{item.badge}</Text>}
      <Text className={styles.menuArrow}>›</Text>
    </View>
  );

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <View className={styles.userInfo}>
          <View className={styles.avatar}>
            <Text>👩</Text>
          </View>
          <View className={styles.userText}>
            <Text className={styles.userName}>爱美的小仙女</Text>
            <Text className={styles.userDesc}>光子嫩肤疗程陪伴中 ✨</Text>
            {isBound && (
              <View className={styles.courseBadge}>
                <Text>{treatment?.clinicName}</Text>
              </View>
            )}
          </View>
        </View>
      </View>

      <View className={styles.cardContainer}>
        <View className={styles.summaryCard}>
          <View className={styles.summaryRow}>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryNum}>{treatment?.currentSession || 0}</Text>
              <Text className={styles.summaryLabel}>当前疗程</Text>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryNum}>{checkinRecords.length}</Text>
              <Text className={styles.summaryLabel}>打卡次数</Text>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryNum}>{photoRecords.length}</Text>
              <Text className={styles.summaryLabel}>照片记录</Text>
            </View>
          </View>
          <View className={styles.progressRow}>
            <View className={styles.progressBar}>
              <View className={styles.progressFill} style={{ width: `${progress}%` }} />
            </View>
            <Text className={styles.progressText}>{progress}%</Text>
          </View>
        </View>
      </View>

      {isBound && treatment && (
        <View className={styles.clinicInfo}>
          <Text className={styles.clinicTitle}>🏥 我的就诊机构</Text>
          <Text className={styles.clinicName}>{treatment.clinicName}</Text>
          <Text className={styles.clinicDoctor}>主治医生：{treatment.doctorName}</Text>
          <View className={styles.clinicRow}>
            <Button className={styles.clinicBtn}>📞 电话咨询</Button>
            <Button className={styles.clinicBtn}>📍 地址导航</Button>
          </View>
        </View>
      )}

      <View className={styles.menuSection}>
        <Text className={styles.menuTitle}>疗程相关</Text>
        <View className={styles.menuCard}>
          {treatmentMenu.map(renderMenuItem)}
        </View>
      </View>

      <View className={styles.menuSection}>
        <Text className={styles.menuTitle}>服务与工具</Text>
        <View className={styles.menuCard}>
          {serviceMenu.map(renderMenuItem)}
        </View>
      </View>
    </View>
  );
};

export default MinePage;
