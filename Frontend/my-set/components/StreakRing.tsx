import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Colors from '@/constants/Colors';
import { FontSizes, FontWeights } from '@/constants/typography';

interface StreakRingProps {
  days: number;
  record: number;
}

export default function StreakRing({ days, record }: StreakRingProps) {
  const size = 130;
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(days / 30, 1); // 30-day cycle
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <View style={styles.container}>
      <View style={styles.ringWrapper}>
        <Svg width={size} height={size} style={styles.svg}>
          {/* Background circle */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={Colors.backgroundElevated}
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Progress circle */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={Colors.primary}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={`${circumference}`}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </Svg>
        <View style={styles.innerContent}>
          <Text style={styles.flame}>🔥</Text>
          <Text style={styles.streakLabel}>SEQUÊNCIA ATIVA</Text>
          <Text style={styles.streakDays}>{days} dias</Text>
          <Text style={styles.streakMotivation}>Não quebre essa{'\n'}sequência!</Text>
        </View>
      </View>
      <View style={styles.recordBadge}>
        <Text style={styles.recordLabel}>Recorde!</Text>
        <Text style={styles.recordValue}>Anterior: {record}d</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: Colors.backgroundCard,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    position: 'relative',
  },
  ringWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  svg: {
    position: 'absolute',
  },
  innerContent: {
    width: 130,
    height: 130,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flame: {
    fontSize: 20,
    marginBottom: 2,
  },
  streakLabel: {
    color: Colors.textSecondary,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.medium,
    letterSpacing: 1,
    marginBottom: 2,
  },
  streakDays: {
    color: Colors.primary,
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.heavy,
  },
  streakMotivation: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    textAlign: 'center',
    marginTop: 2,
  },
  recordBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    alignItems: 'flex-end',
  },
  recordLabel: {
    color: Colors.primary,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.bold,
  },
  recordValue: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
  },
});
