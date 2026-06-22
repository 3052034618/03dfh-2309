import React, { useState } from 'react';
import { View, Text, Input, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useTreatment } from '@/store/TreatmentContext';
import styles from './index.module.scss';

const BindPage: React.FC = () => {
  const { treatment, bindTreatment, isBound } = useTreatment();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleBind = async () => {
    if (!code.trim()) {
      Taro.showToast({ title: '请输入疗程码', icon: 'none' });
      return;
    }
    setLoading(true);
    try {
      const success = await bindTreatment(code.trim());
      if (success) {
        Taro.showToast({ title: '绑定成功', icon: 'success' });
        setTimeout(() => {
          Taro.switchTab({ url: '/pages/home/index' });
        }, 800);
      } else {
        Taro.showToast({ title: '疗程码无效，请检查后重试', icon: 'none' });
      }
    } catch (e) {
      console.error('[Bind] 绑定失败', e);
      Taro.showToast({ title: '绑定失败，请稍后重试', icon: 'none' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className={styles.page}>
      <View className={styles.hero}>
        <Text className={styles.heroIcon}>🔗</Text>
        <Text className={styles.heroTitle}>绑定我的疗程</Text>
        <Text className={styles.heroDesc}>
          {isBound
            ? '已绑定疗程，开启全程陪伴变美之旅 ✨'
            : '请输入机构提供的疗程码，开启全程陪伴'}
        </Text>
      </View>

      {isBound && treatment ? (
        <>
          <View className={styles.boundInfo}>
            <Text className={styles.boundTitle}>✅ 已绑定疗程</Text>
            <View className={styles.boundRow}>
              <Text className={styles.boundLabel}>机构名称</Text>
              <Text className={styles.boundValue}>{treatment.clinicName}</Text>
            </View>
            <View className={styles.boundRow}>
              <Text className={styles.boundLabel}>主治医生</Text>
              <Text className={styles.boundValue}>{treatment.doctorName}</Text>
            </View>
            <View className={styles.boundRow}>
              <Text className={styles.boundLabel}>疗程总数</Text>
              <Text className={styles.boundValue}>共 {treatment.totalSessions} 次 · 第 {treatment.currentSession} 次进行中</Text>
            </View>
            <View className={styles.codeBox}>
              <Text className={styles.codeText}>{treatment.code}</Text>
            </View>
          </View>

          <View className={styles.tipsCard}>
            <Text className={styles.tipsTitle}>💡 使用指引</Text>
            <View className={styles.tipsList}>
              <View className={styles.tipItem}>
                <View className={styles.tipNum}><Text>1</Text></View>
                <Text className={styles.tipText}>首页会显示每次治疗的倒计时和提醒</Text>
              </View>
              <View className={styles.tipItem}>
                <View className={styles.tipNum}><Text>2</Text></View>
                <Text className={styles.tipText}>术前 48 小时记得查看「术前准备」清单</Text>
              </View>
              <View className={styles.tipItem}>
                <View className={styles.tipNum}><Text>3</Text></View>
                <Text className={styles.tipText}>术后每天打卡记录，系统会解读你的皮肤状态</Text>
              </View>
              <View className={styles.tipItem}>
                <View className={styles.tipNum}><Text>4</Text></View>
                <Text className={styles.tipText}>有问题随时在「咨询」里联系你的专属顾问</Text>
              </View>
            </View>
          </View>
        </>
      ) : (
        <>
          <View className={styles.formCard}>
            <View className={styles.formLabel}>
              <Text>🔐</Text>
              <Text>请输入疗程码</Text>
            </View>

            <View className={styles.inputWrap}>
              <Text className={styles.inputIcon}>🎁</Text>
              <Input
                className={styles.input}
                placeholder="如：PHOTON-XXXXXX-XXXXX"
                value={code}
                onInput={e => setCode(e.detail.value.toUpperCase())}
                maxLength={24}
              />
            </View>

            <Text className={styles.hint}>
              疗程码由就诊机构提供，可在订单或收据中找到
            </Text>

            <Button
              className={styles.submitBtn}
              onClick={handleBind}
              disabled={loading}
            >
              {loading ? '绑定中...' : '确认绑定'}
            </Button>
          </View>

          <View className={styles.tipsCard}>
            <Text className={styles.tipsTitle}>❓ 如何获取疗程码</Text>
            <View className={styles.tipsList}>
              <View className={styles.tipItem}>
                <View className={styles.tipNum}><Text>1</Text></View>
                <Text className={styles.tipText}>向就诊机构前台或你的顾问询问</Text>
              </View>
              <View className={styles.tipItem}>
                <View className={styles.tipNum}><Text>2</Text></View>
                <Text className={styles.tipText}>在购买疗程的订单详情中查看</Text>
              </View>
              <View className={styles.tipItem}>
                <View className={styles.tipNum}><Text>3</Text></View>
                <Text className={styles.tipText}>疗程卡或收据上的编号即疗程码</Text>
              </View>
            </View>
          </View>
        </>
      )}
    </View>
  );
};

export default BindPage;
