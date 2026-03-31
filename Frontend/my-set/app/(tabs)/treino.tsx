import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome } from '@expo/vector-icons';
import MuscleRadar from '@/components/MuscleRadar';
import ExerciseListItem from '@/components/ExerciseListItem';
import Colors from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { workoutPlans, Exercise } from '@/data/mockData';

export default function TreinoScreen() {
  const [selectedPlanId, setSelectedPlanId] = useState(workoutPlans[0].id);
  const [showWorkoutPicker, setShowWorkoutPicker] = useState(false);

  const selectedPlan = workoutPlans.find(p => p.id === selectedPlanId) || workoutPlans[0];
  const [exercises, setExercises] = useState<Exercise[]>(
    selectedPlan.exercises.map(e => ({ ...e }))
  );

  // Recalcular ao trocar de treino
  const handleSelectWorkout = (planId: string) => {
    setSelectedPlanId(planId);
    const plan = workoutPlans.find(p => p.id === planId) || workoutPlans[0];
    setExercises(plan.exercises.map(e => ({ ...e, completed: false })));
    setShowWorkoutPicker(false);
  };

  const completedCount = exercises.filter(e => e.completed).length;
  const progressPercent = exercises.length > 0
    ? Math.round((completedCount / exercises.length) * 100)
    : 0;

  const toggleExercise = (id: string) => {
    setExercises(prev =>
      prev.map(ex => ex.id === id ? { ...ex, completed: !ex.completed } : ex)
    );
  };

  const moveExercise = (id: string, direction: 'up' | 'down') => {
    setExercises(prev => {
      const index = prev.findIndex(e => e.id === id);
      if (index < 0) return prev;
      const newIndex = direction === 'up' ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= prev.length) return prev;
      const copy = [...prev];
      [copy[index], copy[newIndex]] = [copy[newIndex], copy[index]];
      return copy;
    });
  };

  // Dados do radar do treino selecionado
  const radarData = selectedPlan.muscleRadar;

  // Tempo estimado
  const estimatedMinutes = exercises.length * 7;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.headerLeft}>
              {/* Dropdown trigger */}
              <TouchableOpacity
                style={styles.workoutSelector}
                onPress={() => setShowWorkoutPicker(!showWorkoutPicker)}
                activeOpacity={0.7}
              >
                <Text style={styles.title}>{selectedPlan.name} {selectedPlan.emoji}</Text>
                <FontAwesome
                  name={showWorkoutPicker ? 'chevron-up' : 'chevron-down'}
                  size={14}
                  color={Colors.primary}
                  style={styles.dropdownIcon}
                />
              </TouchableOpacity>
              <Text style={styles.subtitle}>
                {completedCount}/{exercises.length} exercícios • ~{estimatedMinutes} min
              </Text>
            </View>
            <Text style={styles.progressText}>{progressPercent}%</Text>
          </View>

          {/* Progress bar */}
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
          </View>
        </View>

        {/* Workout Picker Dropdown */}
        {showWorkoutPicker && (
          <View style={styles.pickerDropdown}>
            {workoutPlans.map((plan) => (
              <TouchableOpacity
                key={plan.id}
                style={[
                  styles.pickerOption,
                  plan.id === selectedPlanId && styles.pickerOptionActive,
                ]}
                onPress={() => handleSelectWorkout(plan.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.pickerEmoji}>{plan.emoji}</Text>
                <View style={styles.pickerContent}>
                  <Text style={[
                    styles.pickerName,
                    plan.id === selectedPlanId && styles.pickerNameActive,
                  ]}>{plan.name}</Text>
                  <Text style={styles.pickerMeta}>{plan.exercises.length} exercícios</Text>
                </View>
                {plan.id === selectedPlanId && (
                  <FontAwesome name="check" size={14} color={Colors.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Exercises Section (FIRST) */}
        <View style={styles.exercisesSection}>
          <Text style={styles.sectionTitle}>EXERCÍCIOS</Text>
          {exercises.map((exercise, index) => (
            <ExerciseListItem
              key={exercise.id}
              exercise={exercise}
              showCheckbox
              showReorder
              onToggle={toggleExercise}
              onMoveUp={(id) => moveExercise(id, 'up')}
              onMoveDown={(id) => moveExercise(id, 'down')}
              isFirst={index === 0}
              isLast={index === exercises.length - 1}
            />
          ))}
        </View>

        {/* Muscle Radar (BELOW exercises) */}
        <MuscleRadar labels={radarData.labels} values={radarData.values} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 60,
    paddingBottom: Spacing.lg,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerLeft: {
    flex: 1,
  },
  workoutSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  dropdownIcon: {
    marginTop: 2,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    marginTop: 4,
  },
  progressText: {
    color: Colors.primary,
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: Colors.backgroundElevated,
    borderRadius: 3,
    marginTop: Spacing.md,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
    minWidth: 4,
  },
  pickerDropdown: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  pickerOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.md,
  },
  pickerOptionActive: {
    backgroundColor: Colors.primaryMuted,
  },
  pickerEmoji: {
    fontSize: 24,
  },
  pickerContent: {
    flex: 1,
  },
  pickerName: {
    color: Colors.textPrimary,
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
  },
  pickerNameActive: {
    color: Colors.primary,
  },
  pickerMeta: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    marginTop: 2,
  },
  exercisesSection: {
    marginTop: Spacing.sm,
  },
  sectionTitle: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.semibold,
    letterSpacing: 1.5,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
});
