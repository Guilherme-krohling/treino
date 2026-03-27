import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { WeekDay } from '@/data/mockData';

interface WeekCalendarProps {
  days: WeekDay[];
}

export default function WeekCalendar({ days }: WeekCalendarProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ESTA SEMANA</Text>
      <View style={styles.daysRow}>
        {days.map((day, index) => (
          <View key={index} style={styles.dayColumn}>
            <Text style={[styles.dayLabel, day.isToday && styles.dayLabelToday]}>{day.label}</Text>
            <View style={[
              styles.dayIndicator,
              day.completed && styles.dayCompleted,
              day.isToday && !day.completed && styles.dayToday,
              day.isRest && styles.dayRest,
            ]}>
              {day.completed ? (
                <FontAwesome name="check" size={14} color={Colors.textPrimary} />
              ) : day.isRest ? (
                <Text style={styles.restText}>HI</Text>
              ) : day.isToday ? (
                <View style={styles.todayDot} />
              ) : (
                <Text style={styles.emptyText}>-</Text>
              )}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  title: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.semibold,
    letterSpacing: 1.5,
    marginBottom: Spacing.md,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayColumn: {
    alignItems: 'center',
    gap: Spacing.sm,
  },
  dayLabel: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.medium,
  },
  dayLabelToday: {
    color: Colors.primary,
    fontWeight: FontWeights.bold,
  },
  dayIndicator: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.backgroundElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCompleted: {
    backgroundColor: Colors.primary,
  },
  dayToday: {
    borderWidth: 2,
    borderColor: Colors.primary,
    backgroundColor: 'transparent',
  },
  dayRest: {
    backgroundColor: Colors.backgroundElevated,
  },
  todayDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  restText: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.bold,
  },
  emptyText: {
    color: Colors.textMuted,
    fontSize: FontSizes.md,
  },
});
