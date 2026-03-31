import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';

interface WorkoutCardProps {
  name: string;
  emoji: string;
  exerciseCount: number;
  estimatedMinutes: number;
  tags: string[];
  extraTags: number;
  onStartWorkout?: () => void;
}

export default function WorkoutCard({ name, emoji, exerciseCount, estimatedMinutes, tags, extraTags, onStartWorkout }: WorkoutCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>🏋️ TREINO DO DIA</Text>
      </View>

      <Text style={styles.workoutName}>
        {name} {emoji}
      </Text>

      <Text style={styles.meta}>
        {exerciseCount} exercícios • ~{estimatedMinutes} min estimados
      </Text>

      <View style={styles.tagsRow}>
        {tags.map((tag) => (
          <View key={tag} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
        {extraTags > 0 && (
          <View style={styles.tagExtra}>
            <Text style={styles.tagExtraText}>+{extraTags}</Text>
          </View>
        )}
      </View>

      <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={onStartWorkout}>
        <Text style={styles.buttonText}>Iniciar Treino</Text>
        <FontAwesome name="chevron-right" size={14} color={Colors.textPrimary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  header: {
    marginBottom: Spacing.sm,
  },
  label: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.semibold,
    letterSpacing: 1,
  },
  workoutName: {
    color: Colors.textPrimary,
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
    marginBottom: Spacing.xs,
  },
  meta: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: FontSizes.sm,
    marginBottom: Spacing.md,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  tag: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  tagText: {
    color: Colors.textPrimary,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.medium,
  },
  tagExtra: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  tagExtraText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.medium,
  },
  button: {
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  buttonText: {
    color: Colors.textPrimary,
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
  },
});
