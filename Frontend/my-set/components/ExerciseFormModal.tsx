import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Modal, ScrollView } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { FontSizes, FontWeights } from '@/constants/typography';
import { muscleGroups } from '@/data/mockData';

interface ExerciseFormData {
  id?: string;
  name: string;
  muscleGroup: string;
  weight: number;
  reps: number;
  sets: number;
  pr: number;
}

interface ExerciseFormModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (data: ExerciseFormData) => void;
  onDelete?: () => void;
  initialData?: ExerciseFormData | null;
}

export default function ExerciseFormModal({ visible, onClose, onSave, onDelete, initialData }: ExerciseFormModalProps) {
  const isEditing = !!initialData?.id;
  const [name, setName] = useState(initialData?.name || '');
  const [selectedGroup, setSelectedGroup] = useState(initialData?.muscleGroup || 'Peito');
  const [weight, setWeight] = useState(initialData?.weight?.toString() || '');
  const [reps, setReps] = useState(initialData?.reps?.toString() || '');
  const [sets, setSets] = useState(initialData?.sets?.toString() || '3');
  const [pr, setPr] = useState(initialData?.pr?.toString() || '');
  const [showGroupPicker, setShowGroupPicker] = useState(false);

  const handleSave = () => {
    if (!name.trim()) return;
    onSave({
      id: initialData?.id,
      name: name.trim(),
      muscleGroup: selectedGroup,
      weight: parseFloat(weight) || 0,
      reps: parseInt(reps) || 0,
      sets: parseInt(sets) || 3,
      pr: parseFloat(pr) || 0,
    });
    onClose();
  };

  // Grupos musculares sem "Todos"
  const groups = muscleGroups.filter(g => g !== 'Todos');

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>{isEditing ? 'Editar Exercício' : 'Novo Exercício'}</Text>
              <TouchableOpacity onPress={onClose} activeOpacity={0.7}>
                <FontAwesome name="times" size={22} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>

            {/* Nome */}
            <Text style={styles.label}>Nome do Exercício</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Ex: Supino Reto c/ Barra"
              placeholderTextColor={Colors.textMuted}
              selectionColor={Colors.primary}
            />

            {/* Grupo Muscular */}
            <Text style={styles.label}>Grupo Muscular</Text>
            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => setShowGroupPicker(!showGroupPicker)}
              activeOpacity={0.7}
            >
              <Text style={styles.pickerText}>{selectedGroup}</Text>
              <FontAwesome name={showGroupPicker ? 'chevron-up' : 'chevron-down'} size={14} color={Colors.textSecondary} />
            </TouchableOpacity>

            {showGroupPicker && (
              <View style={styles.pickerDropdown}>
                {groups.map((group) => (
                  <TouchableOpacity
                    key={group}
                    style={[styles.pickerOption, group === selectedGroup && styles.pickerOptionActive]}
                    onPress={() => {
                      setSelectedGroup(group);
                      setShowGroupPicker(false);
                    }}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.pickerOptionText, group === selectedGroup && styles.pickerOptionTextActive]}>{group}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Campos numéricos em grid */}
            <View style={styles.rowFields}>
              <View style={styles.fieldHalf}>
                <Text style={styles.label}>Peso (kg)</Text>
                <TextInput
                  style={styles.input}
                  value={weight}
                  onChangeText={setWeight}
                  keyboardType="numeric"
                  placeholder="0"
                  placeholderTextColor={Colors.textMuted}
                  selectionColor={Colors.primary}
                />
              </View>
              <View style={styles.fieldHalf}>
                <Text style={styles.label}>Repetições</Text>
                <TextInput
                  style={styles.input}
                  value={reps}
                  onChangeText={setReps}
                  keyboardType="numeric"
                  placeholder="0"
                  placeholderTextColor={Colors.textMuted}
                  selectionColor={Colors.primary}
                />
              </View>
            </View>

            <View style={styles.rowFields}>
              <View style={styles.fieldHalf}>
                <Text style={styles.label}>Séries</Text>
                <TextInput
                  style={styles.input}
                  value={sets}
                  onChangeText={setSets}
                  keyboardType="numeric"
                  placeholder="3"
                  placeholderTextColor={Colors.textMuted}
                  selectionColor={Colors.primary}
                />
              </View>
              <View style={styles.fieldHalf}>
                <Text style={styles.label}>PR (kg)</Text>
                <TextInput
                  style={styles.input}
                  value={pr}
                  onChangeText={setPr}
                  keyboardType="numeric"
                  placeholder="0"
                  placeholderTextColor={Colors.textMuted}
                  selectionColor={Colors.primary}
                />
              </View>
            </View>

            {/* Botões */}
            <TouchableOpacity style={styles.saveButton} onPress={handleSave} activeOpacity={0.8}>
              <FontAwesome name="check" size={16} color={Colors.textPrimary} />
              <Text style={styles.saveButtonText}>{isEditing ? 'Salvar Alterações' : 'Cadastrar Exercício'}</Text>
            </TouchableOpacity>

            {isEditing && onDelete && (
              <TouchableOpacity style={styles.deleteButton} onPress={onDelete} activeOpacity={0.8}>
                <FontAwesome name="trash" size={16} color={Colors.error} />
                <Text style={styles.deleteButtonText}>Excluir Exercício</Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: Colors.backgroundLight,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    padding: Spacing.xl,
    maxHeight: '85%',
    borderTopWidth: 1,
    borderColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.medium,
    marginBottom: Spacing.sm,
    marginTop: Spacing.md,
  },
  input: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    color: Colors.textPrimary,
    fontSize: FontSizes.md,
    height: 48,
  },
  pickerButton: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 48,
  },
  pickerText: {
    color: Colors.textPrimary,
    fontSize: FontSizes.md,
  },
  pickerDropdown: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: Spacing.xs,
    overflow: 'hidden',
  },
  pickerOption: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  pickerOptionActive: {
    backgroundColor: Colors.primaryMuted,
  },
  pickerOptionText: {
    color: Colors.textSecondary,
    fontSize: FontSizes.md,
  },
  pickerOptionTextActive: {
    color: Colors.primary,
    fontWeight: FontWeights.semibold,
  },
  rowFields: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  fieldHalf: {
    flex: 1,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.xl,
  },
  saveButtonText: {
    color: Colors.textPrimary,
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
  },
  deleteButton: {
    backgroundColor: Colors.errorMuted,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.md,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 59, 48, 0.3)',
  },
  deleteButtonText: {
    color: Colors.error,
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
  },
});
