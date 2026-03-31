import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { Exercise } from '@/data/mockData';

interface SeriesEntry {
  label: string;
  kg: string;
  reps: string;
  completed: boolean;
}

interface ExerciseListItemProps {
  exercise: Exercise;
  showCheckbox?: boolean;
  showReorder?: boolean;
  onToggle?: (id: string) => void;
  onMoveUp?: (id: string) => void;
  onMoveDown?: (id: string) => void;
  isFirst?: boolean;
  isLast?: boolean;
}

function getDefaultSeries(sets: number): SeriesEntry[] {
  const entries: SeriesEntry[] = [];
  for (let i = 0; i < sets; i++) {
    let label: string;
    if (i === 0 && sets > 2) label = 'Aquecimento';
    else label = `${i + 1}ª Série`;
    entries.push({ label, kg: '', reps: '', completed: false });
  }
  return entries;
}

export default function ExerciseListItem({
  exercise,
  showCheckbox = false,
  showReorder = false,
  onToggle,
  onMoveUp,
  onMoveDown,
  isFirst = false,
  isLast = false,
}: ExerciseListItemProps) {
  const [expanded, setExpanded] = useState(false);
  const [series, setSeries] = useState<SeriesEntry[]>(getDefaultSeries(exercise.sets));
  const [numSets, setNumSets] = useState(exercise.sets);

  const handleToggleExpand = () => {
    setExpanded(!expanded);
  };

  const handleSetCountChange = (count: number) => {
    const clampedCount = Math.max(1, Math.min(8, count));
    setNumSets(clampedCount);
    setSeries(getDefaultSeries(clampedCount));
  };

  const handleSeriesFieldChange = (index: number, field: 'kg' | 'reps', value: string) => {
    setSeries(prev =>
      prev.map((s, i) => (i === index ? { ...s, [field]: value } : s))
    );
  };

  const handleSeriesToggle = (index: number) => {
    setSeries(prev =>
      prev.map((s, i) => (i === index ? { ...s, completed: !s.completed } : s))
    );
  };

  const allCompleted = series.every(s => s.completed);

  return (
    <View style={[styles.wrapper, allCompleted && showCheckbox && styles.wrapperCompleted]}>
      <TouchableOpacity
        style={styles.container}
        activeOpacity={0.7}
        onPress={showCheckbox ? handleToggleExpand : undefined}
      >
        {/* Reorder buttons */}
        {showReorder && (
          <View style={styles.reorderButtons}>
            <TouchableOpacity
              onPress={() => onMoveUp?.(exercise.id)}
              disabled={isFirst}
              activeOpacity={0.6}
              style={[styles.reorderBtn, isFirst && styles.reorderBtnDisabled]}
            >
              <FontAwesome name="chevron-up" size={10} color={isFirst ? Colors.textMuted : Colors.textSecondary} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onMoveDown?.(exercise.id)}
              disabled={isLast}
              activeOpacity={0.6}
              style={[styles.reorderBtn, isLast && styles.reorderBtnDisabled]}
            >
              <FontAwesome name="chevron-down" size={10} color={isLast ? Colors.textMuted : Colors.textSecondary} />
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.iconContainer}>
          <Text style={styles.icon}>{exercise.icon}</Text>
        </View>

        <View style={styles.content}>
          <Text style={[styles.name, allCompleted && showCheckbox && styles.nameCompleted]}>{exercise.name}</Text>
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
          <View style={styles.expandRow}>
            <View style={[styles.checkbox, allCompleted && styles.checkboxCompleted]}>
              {allCompleted && (
                <FontAwesome name="check" size={12} color={Colors.textPrimary} />
              )}
            </View>
            <FontAwesome
              name={expanded ? 'chevron-up' : 'chevron-down'}
              size={12}
              color={Colors.textMuted}
              style={styles.expandIcon}
            />
          </View>
        )}

        {!showCheckbox && (
          <FontAwesome name="chevron-right" size={14} color={Colors.textMuted} />
        )}
      </TouchableOpacity>

      {/* Expanded Series Panel */}
      {expanded && showCheckbox && (
        <View style={styles.seriesPanel}>
          {/* PR Label */}
          {exercise.pr && (
            <View style={styles.prRow}>
              <Text style={styles.prLabel}>🏆 PR Atual:</Text>
              <Text style={styles.prValue}>{exercise.pr} kg</Text>
            </View>
          )}

          {/* Set count controls */}
          <View style={styles.setCountRow}>
            <Text style={styles.setCountLabel}>Nº de Séries:</Text>
            <View style={styles.setCountControls}>
              <TouchableOpacity
                style={styles.setCountBtn}
                onPress={() => handleSetCountChange(numSets - 1)}
                activeOpacity={0.7}
              >
                <FontAwesome name="minus" size={12} color={Colors.textPrimary} />
              </TouchableOpacity>
              <Text style={styles.setCountValue}>{numSets}</Text>
              <TouchableOpacity
                style={styles.setCountBtn}
                onPress={() => handleSetCountChange(numSets + 1)}
                activeOpacity={0.7}
              >
                <FontAwesome name="plus" size={12} color={Colors.textPrimary} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Series list */}
          {series.map((s, index) => (
            <View key={index} style={[styles.seriesRow, s.completed && styles.seriesRowCompleted]}>
              <TouchableOpacity
                style={[styles.seriesCheckbox, s.completed && styles.seriesCheckboxCompleted]}
                onPress={() => handleSeriesToggle(index)}
                activeOpacity={0.7}
              >
                {s.completed && <FontAwesome name="check" size={10} color={Colors.textPrimary} />}
              </TouchableOpacity>
              <Text style={[styles.seriesLabel, s.completed && styles.seriesLabelCompleted]}>{s.label}</Text>
              <View style={styles.seriesInputGroup}>
                <TextInput
                  style={styles.seriesInput}
                  value={s.kg}
                  onChangeText={(v) => handleSeriesFieldChange(index, 'kg', v)}
                  keyboardType="numeric"
                  placeholder="kg"
                  placeholderTextColor={Colors.textMuted}
                  selectionColor={Colors.primary}
                />
                <Text style={styles.seriesX}>×</Text>
                <TextInput
                  style={styles.seriesInput}
                  value={s.reps}
                  onChangeText={(v) => handleSeriesFieldChange(index, 'reps', v)}
                  keyboardType="numeric"
                  placeholder="reps"
                  placeholderTextColor={Colors.textMuted}
                  selectionColor={Colors.primary}
                />
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  wrapperCompleted: {
    borderColor: Colors.primary,
    borderWidth: 1,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  reorderButtons: {
    marginRight: Spacing.sm,
    gap: 4,
  },
  reorderBtn: {
    width: 24,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.backgroundElevated,
    borderRadius: 4,
  },
  reorderBtnDisabled: {
    opacity: 0.3,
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
  nameCompleted: {
    color: Colors.textSecondary,
    textDecorationLine: 'line-through',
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
  expandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  expandIcon: {
    marginLeft: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    borderColor: Colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCompleted: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },

  // Series Panel
  seriesPanel: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    padding: Spacing.lg,
    backgroundColor: Colors.backgroundLight,
  },
  prRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
    backgroundColor: Colors.primaryMuted,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  prLabel: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.medium,
  },
  prValue: {
    color: Colors.primary,
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
  },
  setCountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  setCountLabel: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.medium,
  },
  setCountControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  setCountBtn: {
    width: 30,
    height: 30,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.backgroundElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  setCountValue: {
    color: Colors.textPrimary,
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
    minWidth: 20,
    textAlign: 'center',
  },
  seriesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  seriesRowCompleted: {
    opacity: 0.6,
  },
  seriesCheckbox: {
    width: 22,
    height: 22,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    borderColor: Colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seriesCheckboxCompleted: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  seriesLabel: {
    color: Colors.textSecondary,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.medium,
    width: 80,
  },
  seriesLabelCompleted: {
    textDecorationLine: 'line-through',
  },
  seriesInputGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    justifyContent: 'flex-end',
  },
  seriesInput: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    color: Colors.textPrimary,
    fontSize: FontSizes.sm,
    width: 60,
    textAlign: 'center',
    height: 34,
  },
  seriesX: {
    color: Colors.textMuted,
    fontSize: FontSizes.md,
  },
});
