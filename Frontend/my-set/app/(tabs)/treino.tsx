import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import MuscleRadar from '@/components/MuscleRadar';
import ExerciseListItem from '@/components/ExerciseListItem';
import Colors from '@/constants/Colors';
import { Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { workoutExercises, muscleRadarData } from '@/data/mockData';

export default function TreinoScreen() {
  const [exercises, setExercises] = useState(workoutExercises);

  const completedCount = exercises.filter(e => e.completed).length;
  const totalSets = exercises.reduce((acc, e) => acc + e.sets, 0);
  const completedSets = exercises.filter(e => e.completed).reduce((acc, e) => acc + e.sets, 0);
  const progressPercent = Math.round((completedSets / totalSets) * 100);

  const toggleExercise = (id: string) => {
    setExercises(prev =>
      prev.map(ex => ex.id === id ? { ...ex, completed: !ex.completed } : ex)
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.title}>Peito & Tríceps 💪</Text>
              <Text style={styles.subtitle}>{completedCount}/{exercises.length * exercises[0].sets} séries concluídas</Text>
            </View>
            <Text style={styles.progressText}>{progressPercent}%</Text>
          </View>
        </View>

        <MuscleRadar labels={muscleRadarData.labels} values={muscleRadarData.values} />

        <View style={styles.exercisesSection}>
          {exercises.map((exercise) => (
            <ExerciseListItem
              key={exercise.id}
              exercise={exercise}
              showCheckbox
              onToggle={toggleExercise}
            />
          ))}
        </View>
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
  exercisesSection: {
    marginTop: Spacing.sm,
  },
});
