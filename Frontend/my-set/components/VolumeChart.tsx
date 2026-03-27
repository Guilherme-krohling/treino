import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Colors from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { VolumeDay } from '@/data/mockData';

interface VolumeChartProps {
  data: VolumeDay[];
  total: number;
  unit: string;
  change: string;
}

export default function VolumeChart({ data, total, unit, change }: VolumeChartProps) {
  const maxVolume = Math.max(...data.map(d => d.volume));

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>VOLUME SEMANAL</Text>
        <View style={styles.changeBadge}>
          <Text style={styles.changeText}>↗ {change}</Text>
        </View>
      </View>

      <Text style={styles.totalVolume}>{total} <Text style={styles.unit}>{unit}</Text></Text>

      <View style={styles.chartRow}>
        {data.map((day, index) => {
          const barHeight = (day.volume / maxVolume) * 80;
          const isHighest = day.volume === maxVolume;
          return (
            <View key={index} style={styles.barColumn}>
              <View style={styles.barWrapper}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: barHeight,
                      backgroundColor: isHighest ? Colors.primary : Colors.backgroundElevated,
                    },
                  ]}
                />
              </View>
              <Text style={[styles.barLabel, isHighest && styles.barLabelActive]}>
                {day.day}
              </Text>
            </View>
          );
        })}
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  title: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.semibold,
    letterSpacing: 1.5,
  },
  changeBadge: {
    backgroundColor: Colors.successMuted,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  changeText: {
    color: Colors.success,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.semibold,
  },
  totalVolume: {
    color: Colors.textPrimary,
    fontSize: FontSizes.xxxl,
    fontWeight: FontWeights.bold,
    marginBottom: Spacing.lg,
  },
  unit: {
    color: Colors.textSecondary,
    fontSize: FontSizes.md,
    fontWeight: FontWeights.regular,
  },
  chartRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 100,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
  },
  barWrapper: {
    height: 80,
    justifyContent: 'flex-end',
    marginBottom: Spacing.sm,
  },
  bar: {
    width: 24,
    borderRadius: 4,
    minHeight: 4,
  },
  barLabel: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
  },
  barLabelActive: {
    color: Colors.primary,
    fontWeight: FontWeights.bold,
  },
});
