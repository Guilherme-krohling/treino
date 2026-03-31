import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import DayPlanItem from '@/components/DayPlanItem';
import ImbalanceAlert from '@/components/ImbalanceAlert';
import MuscleBalanceBar from '@/components/MuscleBalanceBar';
import Colors from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { weekPlan, muscleBalance, workoutPlans, DayPlan } from '@/data/mockData';

export default function PlanoScreen() {
  const [plan, setPlan] = useState<DayPlan[]>(weekPlan.map(p => ({ ...p })));
  const [viewMode, setViewMode] = useState<'semanal' | 'mensal'>('semanal');

  const availableWorkouts = workoutPlans.map(wp => wp.name);

  const handleChangeWorkout = (dayOfWeek: string, workoutName: string | null) => {
    setPlan(prev =>
      prev.map(p =>
        p.dayOfWeek === dayOfWeek
          ? { ...p, workout: workoutName, isScheduled: workoutName !== null }
          : p
      )
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>
            Planejamento <Text style={styles.titleAccent}>{viewMode === 'semanal' ? 'Semanal' : 'Mensal'}</Text>
          </Text>
          <Text style={styles.subtitle}>20-26 Fev, 2026</Text>
        </View>

        {/* Toggle Semanal / Mensal */}
        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[styles.toggleBtn, viewMode === 'semanal' && styles.toggleBtnActive]}
            onPress={() => setViewMode('semanal')}
            activeOpacity={0.7}
          >
            <Text style={[styles.toggleText, viewMode === 'semanal' && styles.toggleTextActive]}>Semanal</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, viewMode === 'mensal' && styles.toggleBtnActive]}
            onPress={() => setViewMode('mensal')}
            activeOpacity={0.7}
          >
            <Text style={[styles.toggleText, viewMode === 'mensal' && styles.toggleTextActive]}>Mensal</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.weekContainer}>
          {plan.map((dayPlan, index) => (
            <DayPlanItem
              key={index}
              plan={dayPlan}
              onChangeWorkout={handleChangeWorkout}
              availableWorkouts={availableWorkouts}
            />
          ))}
        </View>

        <ImbalanceAlert />

        <View style={styles.balanceSection}>
          <Text style={styles.sectionTitle}>EQUILÍBRIO MUSCULAR</Text>
          {muscleBalance.map((item, index) => (
            <MuscleBalanceBar key={index} data={item} />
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
    paddingBottom: Spacing.sm,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: FontSizes.xxxl,
    fontWeight: FontWeights.bold,
  },
  titleAccent: {
    color: Colors.primary,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    marginTop: 4,
  },
  toggleRow: {
    flexDirection: 'row',
    marginHorizontal: Spacing.lg,
    marginVertical: Spacing.lg,
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  toggleBtnActive: {
    backgroundColor: Colors.primary,
  },
  toggleText: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.semibold,
  },
  toggleTextActive: {
    color: Colors.textPrimary,
  },
  weekContainer: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    marginHorizontal: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  balanceSection: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    marginHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.lg,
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
