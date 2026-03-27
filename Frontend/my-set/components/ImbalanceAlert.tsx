import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';

export default function ImbalanceAlert() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <FontAwesome name="warning" size={16} color={Colors.warning} />
        <Text style={styles.title}>Desequilíbrio Detectado</Text>
      </View>
      <Text style={styles.description}>
        Seu volume de{' '}
        <Text style={styles.highlight}>isquiotibiais</Text>
        {' '}e{' '}
        <Text style={styles.highlight}>glúteo</Text>
        {' '}está muito baixo em relação ao quadríceps. Adicione um treino de posterior esta semana.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.warningMuted,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginHorizontal: Spacing.lg,
    marginVertical: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 204, 0, 0.25)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  title: {
    color: Colors.warning,
    fontSize: FontSizes.md,
    fontWeight: FontWeights.bold,
  },
  description: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    lineHeight: 20,
  },
  highlight: {
    color: Colors.primary,
    fontWeight: FontWeights.semibold,
  },
});
