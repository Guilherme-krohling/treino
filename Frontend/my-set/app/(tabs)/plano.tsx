import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import DayPlanItem from '@/components/DayPlanItem';
import ImbalanceAlert from '@/components/ImbalanceAlert';
import MuscleBalanceBar from '@/components/MuscleBalanceBar';
import Colors from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { weekPlan, muscleBalance } from '@/data/mockData';

export default function PlanoScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>
            Planejamento <Text style={styles.titleAccent}>Semanal</Text>
          </Text>
          <Text style={styles.subtitle}>20-26 Fev, 2026</Text>
        </View>

        <View style={styles.weekContainer}>
          {weekPlan.map((plan, index) => (
            <DayPlanItem key={index} plan={plan} />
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
    paddingBottom: Spacing.lg,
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
