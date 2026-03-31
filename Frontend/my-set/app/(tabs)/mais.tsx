import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Switch, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { userProfile } from '@/data/mockData';

interface MenuItem {
  icon: string;
  label: string;
  subtitle?: string;
  badge?: string;
  badgeColor?: string;
  hasArrow?: boolean;
  onPress?: () => void;
}

export default function MaisScreen() {
  const [darkMode, setDarkMode] = useState(true);
  const [language, setLanguage] = useState('pt-BR');

  const handleLogout = () => {
    Alert.alert(
      'Sair',
      'Tem certeza que deseja sair?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sair', style: 'destructive', onPress: () => { /* mock logout */ } },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Mais</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileAvatar}>
            <Text style={styles.profileAvatarText}>{userProfile.avatarInitial}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{userProfile.name}</Text>
            <Text style={styles.profileStreak}>🔥 {userProfile.streak} dias de sequência</Text>
          </View>
          <TouchableOpacity activeOpacity={0.7}>
            <FontAwesome name="pencil" size={16} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Configurações Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CONFIGURAÇÕES</Text>
          <View style={styles.menuCard}>
            {/* Dark Mode */}
            <View style={styles.menuItem}>
              <View style={styles.menuIconContainer}>
                <FontAwesome name="moon-o" size={18} color={Colors.primary} />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuLabel}>Modo Escuro</Text>
                <Text style={styles.menuSubtitle}>Ativado</Text>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: Colors.backgroundElevated, true: Colors.primaryMuted }}
                thumbColor={darkMode ? Colors.primary : Colors.textSecondary}
              />
            </View>

            <View style={styles.menuDivider} />

            {/* Idioma */}
            <TouchableOpacity
              style={styles.menuItem}
              activeOpacity={0.7}
              onPress={() => setLanguage(language === 'pt-BR' ? 'en-US' : 'pt-BR')}
            >
              <View style={styles.menuIconContainer}>
                <FontAwesome name="globe" size={18} color={Colors.primary} />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuLabel}>Idioma</Text>
                <Text style={styles.menuSubtitle}>
                  {language === 'pt-BR' ? 'Português (BR)' : 'English (US)'}
                </Text>
              </View>
              <FontAwesome name="chevron-right" size={14} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Dados Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>DADOS</Text>
          <View style={styles.menuCard}>
            {/* Relatórios */}
            <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
              <View style={styles.menuIconContainer}>
                <FontAwesome name="bar-chart" size={16} color={Colors.primary} />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuLabel}>Relatórios</Text>
                <Text style={styles.menuSubtitle}>Histórico e análises</Text>
              </View>
              <View style={styles.comingSoonBadge}>
                <Text style={styles.comingSoonText}>Em breve</Text>
              </View>
            </TouchableOpacity>

            <View style={styles.menuDivider} />

            {/* Exportar dados */}
            <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
              <View style={styles.menuIconContainer}>
                <FontAwesome name="download" size={18} color={Colors.primary} />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuLabel}>Exportar Dados</Text>
                <Text style={styles.menuSubtitle}>Baixar histórico de treinos</Text>
              </View>
              <View style={styles.comingSoonBadge}>
                <Text style={styles.comingSoonText}>Em breve</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Premium Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PREMIUM</Text>
          <TouchableOpacity style={styles.premiumCard} activeOpacity={0.8}>
            <View style={styles.premiumHeader}>
              <View style={styles.premiumIconContainer}>
                <FontAwesome name="diamond" size={20} color="#FFD700" />
              </View>
              <View style={styles.premiumContent}>
                <Text style={styles.premiumTitle}>Assinatura Premium</Text>
                <Text style={styles.premiumSubtitle}>Múltiplas fichas, insights de IA avançados e mais</Text>
              </View>
            </View>
            <View style={styles.premiumBadge}>
              <Text style={styles.premiumBadgeText}>Disponível em breve</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Sobre Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SOBRE</Text>
          <View style={styles.menuCard}>
            <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
              <View style={styles.menuIconContainer}>
                <FontAwesome name="info-circle" size={18} color={Colors.primary} />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuLabel}>Sobre o App</Text>
                <Text style={styles.menuSubtitle}>v1.0.0 Beta</Text>
              </View>
              <FontAwesome name="chevron-right" size={14} color={Colors.textMuted} />
            </TouchableOpacity>

            <View style={styles.menuDivider} />

            <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
              <View style={styles.menuIconContainer}>
                <FontAwesome name="envelope" size={16} color={Colors.primary} />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuLabel}>Contato</Text>
                <Text style={styles.menuSubtitle}>Envie feedback ou sugestões</Text>
              </View>
              <FontAwesome name="chevron-right" size={14} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.8}>
          <FontAwesome name="sign-out" size={18} color={Colors.error} />
          <Text style={styles.logoutText}>Sair da Conta</Text>
        </TouchableOpacity>

        <Text style={styles.version}>My Set v1.0.0 • Feito com 🧡</Text>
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
  // Profile
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  profileAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.lg,
  },
  profileAvatarText: {
    color: Colors.textPrimary,
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    color: Colors.textPrimary,
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    marginBottom: 4,
  },
  profileStreak: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
  },
  // Section
  section: {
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
  menuCard: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    marginHorizontal: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  menuContent: {
    flex: 1,
  },
  menuLabel: {
    color: Colors.textPrimary,
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    marginBottom: 2,
  },
  menuSubtitle: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
  },
  menuDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginLeft: 68,
  },
  comingSoonBadge: {
    backgroundColor: Colors.warningMuted,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
  },
  comingSoonText: {
    color: Colors.warning,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.semibold,
  },
  // Premium
  premiumCard: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    marginHorizontal: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  premiumHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  premiumIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  premiumContent: {
    flex: 1,
  },
  premiumTitle: {
    color: '#FFD700',
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
    marginBottom: 4,
  },
  premiumSubtitle: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
  },
  premiumBadge: {
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.2)',
  },
  premiumBadgeText: {
    color: '#FFD700',
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.semibold,
  },
  // Logout
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.errorMuted,
    borderRadius: BorderRadius.lg,
    marginHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 59, 48, 0.25)',
    marginBottom: Spacing.xl,
  },
  logoutText: {
    color: Colors.error,
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
  },
  version: {
    color: Colors.textMuted,
    fontSize: FontSizes.xs,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
});
