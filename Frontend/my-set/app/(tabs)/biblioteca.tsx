import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome } from '@expo/vector-icons';
import SearchBar from '@/components/SearchBar';
import FilterChips from '@/components/FilterChips';
import ExerciseListItem from '@/components/ExerciseListItem';
import ExerciseFormModal from '@/components/ExerciseFormModal';
import Colors from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { allExercises as initialExercises, muscleGroups, Exercise } from '@/data/mockData';

export default function BibliotecaScreen() {
  const [search, setSearch] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('Todos');
  const [exercises, setExercises] = useState<Exercise[]>(initialExercises.map(e => ({ ...e })));
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingExercise, setEditingExercise] = useState<Exercise | null>(null);

  const filteredExercises = useMemo(() => {
    return exercises.filter((ex) => {
      const matchesSearch = ex.name.toLowerCase().includes(search.toLowerCase());
      const matchesGroup = selectedGroup === 'Todos' || ex.muscleGroup === selectedGroup;
      return matchesSearch && matchesGroup;
    });
  }, [search, selectedGroup, exercises]);

  const handleSaveExercise = (data: { id?: string; name: string; muscleGroup: string; weight: number; reps: number; sets: number; pr: number }) => {
    if (data.id) {
      // Edição
      setExercises(prev =>
        prev.map(ex =>
          ex.id === data.id
            ? { ...ex, name: data.name, muscleGroup: data.muscleGroup, weight: data.weight, reps: data.reps, sets: data.sets, pr: data.pr }
            : ex
        )
      );
    } else {
      // Criação
      const newExercise: Exercise = {
        id: `new_${Date.now()}`,
        name: data.name,
        muscleGroup: data.muscleGroup,
        icon: '🏋️',
        weight: data.weight,
        reps: data.reps,
        sets: data.sets,
        pr: data.pr,
      };
      setExercises(prev => [newExercise, ...prev]);
    }
    setEditingExercise(null);
    setShowCreateModal(false);
  };

  const handleDeleteExercise = () => {
    if (editingExercise) {
      setExercises(prev => prev.filter(ex => ex.id !== editingExercise.id));
      setEditingExercise(null);
    }
  };

  const handlePressExercise = (exercise: Exercise) => {
    setEditingExercise(exercise);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.title}>
          Biblioteca <Text style={styles.titleAccent}>de Exercícios</Text>
        </Text>
        <Text style={styles.subtitle}>{exercises.length} exercícios disponíveis</Text>
      </View>

      <SearchBar value={search} onChangeText={setSearch} />
      <FilterChips options={muscleGroups} selected={selectedGroup} onSelect={setSelectedGroup} />

      <FlatList
        data={filteredExercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handlePressExercise(item)} activeOpacity={0.8}>
            <ExerciseListItem exercise={item} />
          </TouchableOpacity>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />

      {/* FAB - Botão Flutuante de Criar */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => {
          setEditingExercise(null);
          setShowCreateModal(true);
        }}
        activeOpacity={0.8}
      >
        <FontAwesome name="plus" size={24} color={Colors.textPrimary} />
      </TouchableOpacity>

      {/* Modal Criar */}
      <ExerciseFormModal
        visible={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSave={handleSaveExercise}
        initialData={null}
      />

      {/* Modal Editar */}
      {editingExercise && (
        <ExerciseFormModal
          visible={true}
          onClose={() => setEditingExercise(null)}
          onSave={handleSaveExercise}
          onDelete={handleDeleteExercise}
          initialData={{
            id: editingExercise.id,
            name: editingExercise.name,
            muscleGroup: editingExercise.muscleGroup,
            weight: editingExercise.weight,
            reps: editingExercise.reps,
            sets: editingExercise.sets,
            pr: editingExercise.pr || 0,
          }}
        />
      )}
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
  fab: {
    position: 'absolute',
    right: Spacing.xl,
    bottom: 90,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});
