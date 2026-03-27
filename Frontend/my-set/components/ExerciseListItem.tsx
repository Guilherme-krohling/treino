import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { Exercise } from '@/data/mockData';

interface ExerciseListItemProps {
  exercise: Exercise;
  showCheckbox?: boolean;
  onToggle?: (id: string) => void;
}

export default function ExerciseListItem({ exercise, showCheckbox = false, onToggle }: ExerciseListItemProps) {
  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.7}
      onPress={() => onToggle?.(exercise.id)}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{exercise.icon}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.name}>{exercise.name}</Text>
        <View style={styles.metaRow}>
          <View style={styles.muscleTag}>
            <Text style={styles.muscleText}>{exercise.muscleGroup}</Text>
          </View>
          <Text style={styles.metaText}>
            ⚖️ {exercise.weight}kg × {exercise.reps}
          </Text>
        </View>
      </View>

      {showCheckbox && (
        <View style={[styles.checkbox, exercise.completed && styles.checkboxCompleted]}>
          {exercise.completed && (
            <FontAwesome name="check" size={12} color={Colors.textPrimary} />
          )}
        </View>
      )}

      {!showCheckbox && (
        <FontAwesome name="chevron-right" size={14} color={Colors.textMuted} />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  icon: {
    fontSize: 20,
  },
  content: {
    flex: 1,
  },
  name: {
    color: Colors.textPrimary,
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  muscleTag: {
    backgroundColor: Colors.primaryMuted,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  muscleText: {
    color: Colors.primary,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.medium,
  },
  metaText: {
    color: Colors.textSecondary,
    fontSize: FontSizes.xs,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    borderColor: Colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.sm,
  },
  checkboxCompleted: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
});
