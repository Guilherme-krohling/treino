import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import StreakRing from '@/components/StreakRing';
import WeekCalendar from '@/components/WeekCalendar';
import WorkoutCard from '@/components/WorkoutCard';
import InsightCard from '@/components/InsightCard';
import VolumeChart from '@/components/VolumeChart';
import Colors from '@/constants/Colors';
import { Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { userProfile, weekDays, todayWorkout, insightData, volumeData, weeklyVolume } from '@/data/mockData';

export default function HomeScreen() {
  const router = useRouter();

  const handleStartWorkout = () => {
    router.push('/treino');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header with greeting */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Bem-vindo de volta 👋</Text>
            <Text style={styles.userName}>Olá, <Text style={styles.userNameBold}>{userProfile.name}!</Text></Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{userProfile.avatarInitial}</Text>
          </View>
        </View>

        {/* Streak Ring */}
        <StreakRing days={userProfile.streak} record={userProfile.streakRecord} />

        {/* Week Calendar */}
        <WeekCalendar days={weekDays} />

        {/* Workout Card */}
        <WorkoutCard
          name={todayWorkout.name}
          emoji={todayWorkout.emoji}
          exerciseCount={todayWorkout.exerciseCount}
          estimatedMinutes={todayWorkout.estimatedMinutes}
          tags={todayWorkout.tags}
          extraTags={todayWorkout.extraTags}
          onStartWorkout={handleStartWorkout}
        />

        {/* Insight Card */}
        <InsightCard data={insightData} />

        {/* Volume Chart */}
        <VolumeChart
          data={volumeData}
          total={weeklyVolume.total}
          unit={weeklyVolume.unit}
          change={weeklyVolume.change}
        />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: 60,
    paddingBottom: Spacing.lg,
  },
  greeting: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    marginBottom: 4,
  },
  userName: {
    color: Colors.textPrimary,
    fontSize: FontSizes.xxxl,
  },
  userNameBold: {
    fontWeight: FontWeights.bold,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Colors.textPrimary,
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
  },
});
