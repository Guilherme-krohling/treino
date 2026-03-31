import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { DayPlan, workoutPlans } from '@/data/mockData';

interface DayPlanItemProps {
  plan: DayPlan;
  onChangeWorkout: (dayOfWeek: string, workoutName: string | null) => void;
  availableWorkouts: string[];
}

export default function DayPlanItem({ plan, onChangeWorkout, availableWorkouts }: DayPlanItemProps) {
  const [showDropdown, setShowDropdown] = useState(false);

  const handleToggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleSelectWorkout = (workoutName: string | null) => {
    onChangeWorkout(plan.dayOfWeek, workoutName);
    setShowDropdown(false);
  };

  return (
    <View>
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
            <TouchableOpacity
              style={styles.addButton}
              activeOpacity={0.7}
              onPress={handleToggleDropdown}
            >
              <FontAwesome name="plus" size={12} color={Colors.textMuted} />
              <Text style={styles.addText}>Adicionar treino</Text>
            </TouchableOpacity>
          )}
        </View>

        {plan.workout && (
          <TouchableOpacity activeOpacity={0.7} onPress={handleToggleDropdown}>
            <FontAwesome
              name={showDropdown ? 'chevron-up' : 'chevron-down'}
              size={14}
              color={Colors.textMuted}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Dropdown de ações */}
      {showDropdown && (
        <View style={styles.dropdown}>
          <Text style={styles.dropdownTitle}>Escolha um treino:</Text>
          {availableWorkouts.map((workout) => (
            <TouchableOpacity
              key={workout}
              style={[
                styles.dropdownOption,
                workout === plan.workout && styles.dropdownOptionActive,
              ]}
              onPress={() => handleSelectWorkout(workout)}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.dropdownOptionText,
                workout === plan.workout && styles.dropdownOptionTextActive,
              ]}>
                {workout}
              </Text>
              {workout === plan.workout && (
                <FontAwesome name="check" size={12} color={Colors.primary} />
              )}
            </TouchableOpacity>
          ))}

          {/* Opção de Descanso (remover treino) */}
          <TouchableOpacity
            style={styles.dropdownOption}
            onPress={() => handleSelectWorkout(null)}
            activeOpacity={0.7}
          >
            <Text style={styles.dropdownRestText}>😴 Descanso (remover)</Text>
          </TouchableOpacity>
        </View>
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
  // Dropdown
  dropdown: {
    backgroundColor: Colors.backgroundLight,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
  },
  dropdownTitle: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.semibold,
    letterSpacing: 1,
    marginBottom: Spacing.sm,
    paddingLeft: 50 + Spacing.lg,
  },
  dropdownOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    marginLeft: 50 + Spacing.lg,
    borderRadius: BorderRadius.sm,
    marginBottom: 2,
  },
  dropdownOptionActive: {
    backgroundColor: Colors.primaryMuted,
  },
  dropdownOptionText: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.medium,
  },
  dropdownOptionTextActive: {
    color: Colors.primary,
    fontWeight: FontWeights.semibold,
  },
  dropdownRestText: {
    color: Colors.textMuted,
    fontSize: FontSizes.sm,
  },
});
