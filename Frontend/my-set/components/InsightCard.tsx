import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Colors from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { InsightData } from '@/data/mockData';

interface InsightCardProps {
  data: InsightData;
}

export default function InsightCard({ data }: InsightCardProps) {
  // Bold the highlight portion within the message
  const parts = data.message.split(data.highlight);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.robotEmoji}>🤖</Text>
        <Text style={styles.title}>INSIGHT DE IA</Text>
      </View>
      <Text style={styles.message}>
        {parts[0]}
        <Text style={styles.highlight}>{data.highlight}</Text>
        {parts[1]}
      </Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  robotEmoji: {
    fontSize: 16,
  },
  title: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.semibold,
    letterSpacing: 1.5,
  },
  message: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    lineHeight: 20,
  },
  highlight: {
    color: Colors.primary,
    fontWeight: FontWeights.bold,
  },
});
