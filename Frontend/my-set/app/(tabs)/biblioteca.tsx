import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import SearchBar from '@/components/SearchBar';
import FilterChips from '@/components/FilterChips';
import ExerciseListItem from '@/components/ExerciseListItem';
import Colors from '@/constants/Colors';
import { Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { allExercises, muscleGroups } from '@/data/mockData';

export default function BibliotecaScreen() {
  const [search, setSearch] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('Todos');

  const filteredExercises = useMemo(() => {
    return allExercises.filter((ex) => {
      const matchesSearch = ex.name.toLowerCase().includes(search.toLowerCase());
      const matchesGroup = selectedGroup === 'Todos' || ex.muscleGroup === selectedGroup;
      return matchesSearch && matchesGroup;
    });
  }, [search, selectedGroup]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.title}>
          Biblioteca <Text style={styles.titleAccent}>de Exercícios</Text>
        </Text>
        <Text style={styles.subtitle}>{filteredExercises.length} exercícios disponíveis</Text>
      </View>

      <SearchBar value={search} onChangeText={setSearch} />
      <FilterChips options={muscleGroups} selected={selectedGroup} onSelect={setSelectedGroup} />

      <FlatList
        data={filteredExercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ExerciseListItem exercise={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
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
  listContent: {
    paddingBottom: 100,
  },
});
