import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { DayPlan } from '@/data/mockData';

interface DayPlanItemProps {
  plan: DayPlan;
}

export default function DayPlanItem({ plan }: DayPlanItemProps) {
  return (
    <View style={styles.container}>
      <View style={styles.dayColumn}>
        <Text style={styles.dayOfWeek}>{plan.dayOfWeek}</Text>
        <Text style={[styles.dayNumber, plan.isScheduled && styles.dayNumberActive]}>
          {plan.dayNumber}
        </Text>
      </View>

      <View style={styles.content}>
        {plan.workout ? (
          <View style={styles.workoutRow}>
            <Text style={styles.workoutName}>{plan.workout}</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Agendado</Text>
            </View>
          </View>
        ) : (
          <TouchableOpacity style={styles.addButton} activeOpacity={0.7}>
            <FontAwesome name="plus" size={12} color={Colors.textMuted} />
            <Text style={styles.addText}>Adicionar treino</Text>
          </TouchableOpacity>
        )}
      </View>

      {plan.workout && (
        <TouchableOpacity activeOpacity={0.7}>
          <FontAwesome name="chevron-down" size={14} color={Colors.textMuted} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dayColumn: {
    width: 50,
    alignItems: 'center',
    marginRight: Spacing.lg,
  },
  dayOfWeek: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.medium,
    marginBottom: 2,
  },
  dayNumber: {
    color: Colors.textSecondary,
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
  },
  dayNumberActive: {
    color: Colors.textPrimary,
  },
  content: {
    flex: 1,
  },
  workoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  workoutName: {
    color: Colors.textPrimary,
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
  },
  statusBadge: {
    backgroundColor: Colors.primaryMuted,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  statusText: {
    color: Colors.primary,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.medium,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  addText: {
    color: Colors.textMuted,
    fontSize: FontSizes.sm,
  },
});
