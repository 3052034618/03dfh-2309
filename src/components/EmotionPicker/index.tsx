import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import type { SkinLevel, EmotionOption } from '@/types';
import { emotionOptions } from '@/data/checkin';
import styles from './index.module.scss';

export type EmotionCategory = 'redness' | 'dryness' | 'stinging';

interface Props {
  category: EmotionCategory;
  value: SkinLevel;
  onChange: (val: SkinLevel) => void;
}

const labelMap: Record<EmotionCategory, { emoji: string; text: string }> = {
  redness: { emoji: '🌸', text: '泛红程度' },
  dryness: { emoji: '💧', text: '干燥程度' },
  stinging: { emoji: '💫', text: '刺痛/痒感' }
};

const EmotionPicker: React.FC<Props> = ({ category, value, onChange }) => {
  const options = emotionOptions[category];
  const label = labelMap[category];

  return (
    <View className={styles.pickerWrap}>
      <View className={styles.pickerLabel}>
        <Text className={styles.labelEmoji}>{label.emoji}</Text>
        <Text className={styles.labelText}>{label.text}</Text>
        <Text className={styles.labelHint}>点击选择</Text>
      </View>

      <View className={styles.options}>
        {options.map((opt: EmotionOption) => (
          <View
            key={opt.level}
            className={classnames(
              styles.option,
              value === opt.level && styles.optionActive
            )}
            style={value === opt.level ? { background: opt.bgColor, borderColor: opt.color } : {}}
            onClick={() => onChange(opt.level)}
          >
            <Text className={styles.optionEmoji}>{opt.emoji}</Text>
            <Text className={styles.optionLabel} style={value === opt.level ? { color: opt.color } : {}}>{opt.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default EmotionPicker;
