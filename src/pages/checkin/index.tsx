import React, { useState, useMemo } from 'react';
import { View, Text, Textarea, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import EmotionPicker from '@/components/EmotionPicker';
import type { SkinLevel } from '@/types';
import { useTreatment } from '@/store/TreatmentContext';
import { reactionExplanations, emotionOptions } from '@/data/checkin';
import styles from './index.module.scss';

const today = new Date().toISOString().split('T')[0];

const CheckinPage: React.FC = () => {
  const { treatment, addCheckin, todayCheckin, checkinRecords } = useTreatment();

  const [redness, setRedness] = useState<SkinLevel>(todayCheckin?.redness ?? 0);
  const [dryness, setDryness] = useState<SkinLevel>(todayCheckin?.dryness ?? 0);
  const [stinging, setStinging] = useState<SkinLevel>(todayCheckin?.stinging ?? 0);
  const [note, setNote] = useState(todayCheckin?.note ?? '');

  const maxLevel = useMemo(() => Math.max(redness, dryness, stinging), [redness, dryness, stinging]);
  const explanation = reactionExplanations[maxLevel];

  const lastCompletedSession = treatment?.sessions.filter(s => s.status === 'completed').slice(-1)[0];
  const daysAfter = lastCompletedSession
    ? Math.max(1, Math.ceil((new Date(today).getTime() - new Date(lastCompletedSession.date).getTime()) / (24 * 60 * 60 * 1000)))
    : 1;

  const handleSubmit = () => {
    if (todayCheckin) {
      Taro.showToast({ title: '今天已打卡', icon: 'success' });
      setTimeout(() => Taro.navigateBack(), 600);
      return;
    }

    addCheckin({
      date: today,
      sessionId: lastCompletedSession?.id || 's1',
      daysAfterTreatment: daysAfter,
      redness,
      dryness,
      stinging,
      note: note.trim() || undefined,
      photos: []
    });

    Taro.showToast({ title: '打卡成功 🌸', icon: 'success' });
    console.log('[Checkin] 打卡成功', { redness, dryness, stinging, note });
    setTimeout(() => Taro.navigateBack(), 800);
  };

  const formatDate = (d: string) => {
    const date = new Date(d);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  };

  const history = checkinRecords.slice(0, 7);

  return (
    <View className={styles.page}>
      <View className={styles.headerCard}>
        <View className={styles.dateBadge}>
          <Text>术后第 {daysAfter} 天</Text>
        </View>
        <Text className={styles.headerTitle}>
          {todayCheckin ? '✅ 今日已打卡' : '📝 记录今天的皮肤状态'}
        </Text>
        <Text className={styles.headerSub}>
          花 30 秒记录一下吧～ 坚持打卡可以让医生更好地了解你的恢复情况
        </Text>
      </View>

      <View className={styles.formCard}>
        <Text className={styles.formTitle}>🎯 皮肤感受</Text>

        <EmotionPicker category="redness" value={redness} onChange={setRedness} />
        <EmotionPicker category="dryness" value={dryness} onChange={setDryness} />
        <EmotionPicker category="stinging" value={stinging} onChange={setStinging} />

        <View className={styles.noteSection}>
          <View className={styles.noteLabel}>
            <Text>💭</Text>
            <Text>今日备注（选填）</Text>
            <Text className={styles.noteHint}>{note.length}/200</Text>
          </View>
          <Textarea
            className={styles.noteInput}
            placeholder="今天的皮肤有什么特别的感受吗？比如用了什么产品、感觉哪里不舒服等..."
            value={note}
            onInput={e => setNote(e.detail.value.slice(0, 200))}
            maxlength={200}
          />
        </View>
      </View>

      <View className={styles.interpretCard}>
        <Text className={styles.interpretTitle}>💚 状态解读</Text>
        <View
          className={styles.interpretBox}
          style={{
            background: explanation.color + '20'
          }}
        >
          <Text className={styles.interpretLevel} style={{ color: explanation.color }}>
            {explanation.title}
          </Text>
          <Text className={styles.interpretContent} style={{ color: explanation.color }}>
            {explanation.content}
          </Text>
        </View>
      </View>

      {history.length > 0 && (
        <View className={styles.historyCard}>
          <View className={styles.historyHeader}>
            <Text>📋 最近打卡记录</Text>
            <Text style={{ fontSize: 24, color: '#A39EAA' }}>共 {checkinRecords.length} 天</Text>
          </View>
          {history.map(record => (
            <View className={styles.historyItem} key={record.id}>
              <View>
                <Text className={styles.historyDate}>
                  {formatDate(record.date)}
                  <Text className={styles.historyDay}>术后第{record.daysAfterTreatment}天</Text>
                </Text>
              </View>
              <View className={styles.historyEmojis}>
                <Text>{emotionOptions.redness[record.redness]?.emoji || '😊'}</Text>
                <Text>{emotionOptions.dryness[record.dryness]?.emoji || '💧'}</Text>
                <Text>{emotionOptions.stinging[record.stinging]?.emoji || '😊'}</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      <View className={styles.bottomBar}>
        <Button className={styles.saveBtn} onClick={handleSubmit}>
          {todayCheckin ? '返回' : '确认打卡'}
        </Button>
      </View>
    </View>
  );
};

export default CheckinPage;
