import React, { useState } from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { mockPrepItems, mockRiskItems } from '@/data/treatment';
import { useTreatment } from '@/store/TreatmentContext';
import styles from './index.module.scss';

const iconClassMap: Record<string, string> = {
  clean: styles.iconClean,
  skincare: styles.iconSkin,
  rest: styles.iconRest,
  risk: styles.iconSkin
};

const PrepPage: React.FC = () => {
  const { riskConfirmed, setRiskConfirmed, nextSessionDays, treatment } = useTreatment();
  const [risks, setRisks] = useState(mockRiskItems.map(r => ({ ...r, confirmed: false })));

  const allRisksConfirmed = risks.every(r => r.confirmed);

  const handleRiskClick = (id: string) => {
    setRisks(prev => prev.map(r =>
      r.id === id ? { ...r, confirmed: !r.confirmed } : r
    ));
  };

  const handleConfirm = () => {
    if (!allRisksConfirmed) {
      Taro.showToast({ title: '请确认所有风险项', icon: 'none' });
      return;
    }
    setRiskConfirmed(true);
    Taro.showModal({
      title: '✅ 确认完成',
      content: '术前准备已完成，期待明天见到你～ 记得当天不要化妆哦！',
      showCancel: false,
      confirmText: '好的'
    });
  };

  const daysLabel = nextSessionDays >= 0
    ? nextSessionDays === 0
      ? '今天'
      : `${nextSessionDays} 天后`
    : '下次治疗';

  return (
    <View className={styles.page}>
      <View className={styles.timelineCard}>
        <Text className={styles.timelineTitle}>{daysLabel}要治疗啦 🌟</Text>
        <Text className={styles.timelineSub}>
          {treatment ? `第 ${treatment.currentSession} 次 · ${treatment.doctorName}` : '按步骤做好准备，效果更安心'}
        </Text>
        <View className={styles.timeline}>
          <View className={styles.timelineStep}>
            <View className={classnames(styles.stepCircle, styles.stepActive)}><Text>1</Text></View>
            <Text className={styles.stepLabel}>前 48h<br/>停用刺激品</Text>
          </View>
          <View className={styles.timelineStep}>
            <View className={classnames(styles.stepCircle, styles.stepActive)}><Text>2</Text></View>
            <Text className={styles.stepLabel}>前 24h<br/>饮食作息</Text>
          </View>
          <View className={styles.timelineStep}>
            <View className={classnames(styles.stepCircle, styles.stepActive)}><Text>3</Text></View>
            <Text className={styles.stepLabel}>当天<br/>风险确认</Text>
          </View>
          <View className={styles.timelineStep}>
            <View className={styles.stepCircle}><Text>4</Text></View>
            <Text className={styles.stepLabel}>到店<br/>美美治疗</Text>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>📋 术前注意事项</Text>
          <Text className={styles.sectionCount}>{mockPrepItems.length} 项</Text>
        </View>
        <View className={styles.prepList}>
          {mockPrepItems.map((item, idx) => (
            <View className={styles.prepCard} key={item.id}>
              <View className={styles.prepHeader}>
                <View className={classnames(styles.prepIcon, iconClassMap[item.category] || styles.iconClean)}>
                  <Text>
                    {item.category === 'clean' ? '🧼' :
                     item.category === 'skincare' ? '💆' :
                     item.category === 'rest' ? '😴' : '☀️'}
                  </Text>
                </View>
                <View className={styles.prepTitle}>
                  <Text className={styles.prepTitleText}>{item.title}</Text>
                  <Text className={styles.prepTime}>提前 {item.timeBefore}</Text>
                </View>
              </View>
              <Text className={styles.prepDesc}>{item.description}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.riskSection}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>⚠️ 到店前风险确认</Text>
          <Text className={styles.sectionCount}>
            {risks.filter(r => r.confirmed).length}/{risks.length} 已确认
          </Text>
        </View>

        {risks.map(risk => (
          <View className={styles.riskCard} key={risk.id} onClick={() => handleRiskClick(risk.id)}>
            <View className={styles.riskCheck}>
              <View className={classnames(styles.checkbox, risk.confirmed && styles.checked)}>
                {risk.confirmed && <Text>✓</Text>}
              </View>
              <View className={styles.riskContent}>
                <Text className={styles.riskQ}>{risk.question}</Text>
                {risk.description && (
                  <Text className={styles.riskDesc}>{risk.description}</Text>
                )}
              </View>
            </View>
          </View>
        ))}
      </View>

      <View className={styles.bottomBar}>
        <Button
          className={styles.secondaryBtn}
          onClick={() => Taro.navigateBack()}
        >
          返回
        </Button>
        <Button
          className={styles.confirmBtn}
          onClick={handleConfirm}
          disabled={!allRisksConfirmed}
        >
          {riskConfirmed ? '✓ 已确认完成' : '全部确认，准备就绪'}
        </Button>
      </View>
    </View>
  );
};

export default PrepPage;
