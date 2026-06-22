import React, { useMemo, useState } from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import { useTreatment } from '@/store/TreatmentContext';
import styles from './index.module.scss';

interface DayInfo {
  date: Date;
  dateStr: string;
  isCurrentMonth: boolean;
  isToday: boolean;
  isTreatment: boolean;
  isAvoidSun: boolean;
  isCompleted: boolean;
  hasCheckin: boolean;
  sessionNumber?: number;
}

const weekLabels = ['日', '一', '二', '三', '四', '五', '六'];

const TreatmentCalendar: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { treatment, checkinRecords } = useTreatment();
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const todayStr = new Date().toISOString().split('T')[0];

  const checkinDates = useMemo(() => {
    return new Set(checkinRecords.map(r => r.date));
  }, [checkinRecords]);

  const days = useMemo<DayInfo[]>(() => {
    const result: DayInfo[] = [];
    const firstDay = new Date(year, month, 1);
    const startDay = firstDay.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const prevMonthDays = new Date(year, month, 0).getDate();
    for (let i = startDay - 1; i >= 0; i--) {
      const d = new Date(year, month - 1, prevMonthDays - i);
      result.push(createDayInfo(d, false, todayStr, treatment, checkinDates));
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(year, month, i);
      result.push(createDayInfo(d, true, todayStr, treatment, checkinDates));
    }

    const remaining = 42 - result.length;
    for (let i = 1; i <= remaining; i++) {
      const d = new Date(year, month + 1, i);
      result.push(createDayInfo(d, false, todayStr, treatment, checkinDates));
    }

    return result;
  }, [year, month, todayStr, treatment, checkinDates]);

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  return (
    <View className={styles.calendarWrap}>
      <View className={styles.headerNav}>
        <View className={styles.navBtn} onClick={prevMonth}>
          <Text>‹</Text>
        </View>
        <Text className={styles.monthTitle}>{year} 年 {month + 1} 月</Text>
        <View className={styles.navBtn} onClick={nextMonth}>
          <Text>›</Text>
        </View>
      </View>

      <View className={styles.weekRow}>
        {weekLabels.map((label, idx) => (
          <View key={label} className={classnames(styles.weekCell, (idx === 0 || idx === 6) && styles.weekend)}>
            <Text>{label}</Text>
          </View>
        ))}
      </View>

      <View className={styles.daysGrid}>
        {days.map((day, idx) => (
          <View
            key={idx}
            className={classnames(
              styles.dayCell,
              !day.isCurrentMonth && styles.dayOtherMonth,
              day.isCurrentMonth && day.isToday && styles.dayToday,
              day.isCurrentMonth && !day.isToday && day.isTreatment && styles.dayTreatment,
              day.isCurrentMonth && !day.isToday && !day.isTreatment && day.isAvoidSun && styles.dayAvoidSun,
              day.isCurrentMonth && !day.isToday && day.isCompleted && !day.isTreatment && styles.dayCompleted
            )}
          >
            <Text className={styles.dayNumber}>{day.date.getDate()}</Text>
            {(day.isTreatment || day.isAvoidSun || day.hasCheckin) && day.isCurrentMonth && !day.isToday && (
              <View className={styles.dayMarks}>
                {day.isTreatment && <View className={classnames(styles.mark, styles.markTreatment)} />}
                {day.isAvoidSun && !day.isTreatment && <View className={classnames(styles.mark, styles.markAvoidSun)} />}
                {day.hasCheckin && <View className={classnames(styles.mark, styles.markCheckin)} />}
              </View>
            )}
          </View>
        ))}
      </View>

      {!compact && (
        <View className={styles.legend}>
          <View className={styles.legendItem}>
            <View className={classnames(styles.legendDot)} style={{ background: '#B39DDB' }} />
            <Text className={styles.legendText}>今天</Text>
          </View>
          <View className={styles.legendItem}>
            <View className={classnames(styles.legendDot)} style={{ background: '#F8BBD0' }} />
            <Text className={styles.legendText}>治疗日</Text>
          </View>
          <View className={styles.legendItem}>
            <View className={classnames(styles.legendDot)} style={{ background: '#FFE0B2' }} />
            <Text className={styles.legendText}>注意防晒</Text>
          </View>
          <View className={styles.legendItem}>
            <View className={classnames(styles.legendDot)} style={{ background: '#C8E6C9' }} />
            <Text className={styles.legendText}>已打卡</Text>
          </View>
        </View>
      )}
    </View>
  );
};

function createDayInfo(
  date: Date,
  isCurrentMonth: boolean,
  todayStr: string,
  treatment: ReturnType<typeof useTreatment>['treatment'],
  checkinDates: Set<string>
): DayInfo {
  const dateStr = date.toISOString().split('T')[0];
  let isTreatment = false;
  let isAvoidSun = false;
  let isCompleted = false;
  let sessionNumber: number | undefined;

  if (treatment) {
    for (const session of treatment.sessions) {
      const sessionDate = new Date(session.date);
      if (sessionDate.toISOString().split('T')[0] === dateStr) {
        isTreatment = true;
        sessionNumber = session.sessionNumber;
        if (session.status === 'completed') {
          isCompleted = true;
        }
      }
      const avoidStart = new Date(session.avoidSunStart);
      const avoidEnd = new Date(session.avoidSunEnd);
      if (date >= avoidStart && date <= avoidEnd) {
        isAvoidSun = true;
      }
    }
  }

  return {
    date,
    dateStr,
    isCurrentMonth,
    isToday: dateStr === todayStr,
    isTreatment,
    isAvoidSun,
    isCompleted,
    hasCheckin: checkinDates.has(dateStr),
    sessionNumber
  };
}

export default TreatmentCalendar;
