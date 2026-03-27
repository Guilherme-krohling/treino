import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Colors from '@/constants/Colors';
import { Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { MuscleBalance } from '@/data/mockData';

interface MuscleBalanceBarProps {
  data: MuscleBalance;
}

export default function MuscleBalanceBar({ data }: MuscleBalanceBarProps) {
  const barColor = data.status === 'Alto' ? Colors.barHigh : data.status === 'OK' ? Colors.barOk : Colors.barLow;
  const statusColor = data.status === 'Alto' ? Colors.barHigh : data.status === 'OK' ? Colors.barOk : Colors.barLow;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{data.muscle}</Text>
      <View style={styles.barContainer}>
        <View style={[styles.barFill, { width: `${data.level}%`, backgroundColor: barColor }]} />
      </View>
      <Text style={[styles.status, { color: statusColor }]}>{data.status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
  },
  label: {
    width: 100,
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.medium,
  },
  barContainer: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.backgroundElevated,
    borderRadius: 4,
    overflow: 'hidden',
    marginHorizontal: Spacing.md,
  },
  barFill: {
    height: '100%',
    borderRadius: 4,
  },
  status: {
    width: 40,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.semibold,
    textAlign: 'right',
  },
});
