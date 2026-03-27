/**
 * Dados Mock centralizados do app GYM
 * Serão substituídos por chamadas à API .NET no futuro
 */

// ============================================
// TIPOS
// ============================================

export interface UserProfile {
  name: string;
  streak: number;
  streakRecord: number;
  avatarInitial: string;
}

export interface WeekDay {
  label: string;
  completed: boolean;
  isToday: boolean;
  isRest: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  icon: string;
  weight: number;
  reps: number;
  sets: number;
  completed?: boolean;
}

export interface DayPlan {
  dayOfWeek: string;
  dayNumber: number;
  workout: string | null;
  isScheduled: boolean;
}

export interface MuscleBalance {
  muscle: string;
  level: number; // 0-100
  status: 'Alto' | 'OK' | 'Baixo';
}

export interface VolumeDay {
  day: string;
  volume: number;
}

export interface InsightData {
  message: string;
  highlight: string;
}

// ============================================
// DADOS
// ============================================

export const userProfile: UserProfile = {
  name: 'Marcus',
  streak: 12,
  streakRecord: 8,
  avatarInitial: 'M',
};

export const weekDays: WeekDay[] = [
  { label: 'S', completed: true, isToday: false, isRest: false },
  { label: 'T', completed: true, isToday: false, isRest: false },
  { label: 'Q', completed: true, isToday: true, isRest: false },
  { label: 'Q', completed: false, isToday: false, isRest: false },
  { label: 'S', completed: false, isToday: false, isRest: false },
  { label: 'S', completed: false, isToday: false, isRest: true },
  { label: 'D', completed: false, isToday: false, isRest: true },
];

export const todayWorkout = {
  name: 'Peito & Tríceps',
  emoji: '💪',
  exerciseCount: 8,
  estimatedMinutes: 55,
  tags: ['Supino', 'Crossover', 'Mergulho'],
  extraTags: 5,
};

export const workoutExercises: Exercise[] = [
  { id: '1', name: 'Supino Reto c/ Barra', muscleGroup: 'Peito', icon: '🏋️', weight: 100, reps: 6, sets: 4, completed: true },
  { id: '2', name: 'Crucifixo Inclinado', muscleGroup: 'Peito', icon: '🏋️', weight: 22, reps: 10, sets: 3, completed: true },
  { id: '3', name: 'Crossover no Cabo', muscleGroup: 'Peito', icon: '🏋️', weight: 30, reps: 12, sets: 3, completed: false },
  { id: '4', name: 'Tríceps Testa', muscleGroup: 'Tríceps', icon: '💪', weight: 25, reps: 10, sets: 3, completed: false },
];

export const allExercises: Exercise[] = [
  { id: '1', name: 'Supino Reto c/ Barra', muscleGroup: 'Peito', icon: '🏋️', weight: 100, reps: 6, sets: 4 },
  { id: '2', name: 'Supino Inclinado Halteres', muscleGroup: 'Peito', icon: '🏋️', weight: 40, reps: 8, sets: 4 },
  { id: '3', name: 'Crucifixo', muscleGroup: 'Peito', icon: '💪', weight: 22, reps: 10, sets: 3 },
  { id: '4', name: 'Crossover', muscleGroup: 'Peito', icon: '🏋️', weight: 10, reps: 15, sets: 3 },
  { id: '5', name: 'Puxada Alta', muscleGroup: 'Costas', icon: '🏋️', weight: 80, reps: 10, sets: 4 },
  { id: '6', name: 'Remada Curvada', muscleGroup: 'Costas', icon: '🏋️', weight: 70, reps: 8, sets: 4 },
  { id: '7', name: 'Remada Unilateral', muscleGroup: 'Costas', icon: '🏋️', weight: 35, reps: 10, sets: 3 },
  { id: '8', name: 'Pulldown', muscleGroup: 'Costas', icon: '🏋️', weight: 60, reps: 12, sets: 3 },
  { id: '9', name: 'Agachamento Livre', muscleGroup: 'Pernas', icon: '🏋️', weight: 120, reps: 6, sets: 4 },
  { id: '10', name: 'Leg Press 45°', muscleGroup: 'Pernas', icon: '🏋️', weight: 300, reps: 10, sets: 4 },
  { id: '11', name: 'Cadeira Extensora', muscleGroup: 'Pernas', icon: '🏋️', weight: 80, reps: 12, sets: 3 },
  { id: '12', name: 'Mesa Flexora', muscleGroup: 'Pernas', icon: '🏋️', weight: 50, reps: 10, sets: 3 },
  { id: '13', name: 'Desenvolvimento', muscleGroup: 'Ombro', icon: '🏋️', weight: 30, reps: 10, sets: 4 },
  { id: '14', name: 'Elevação Lateral', muscleGroup: 'Ombro', icon: '💪', weight: 12, reps: 15, sets: 4 },
  { id: '15', name: 'Rosca Direta', muscleGroup: 'Bíceps', icon: '💪', weight: 30, reps: 10, sets: 3 },
  { id: '16', name: 'Rosca Martelo', muscleGroup: 'Bíceps', icon: '💪', weight: 16, reps: 12, sets: 3 },
  { id: '17', name: 'Tríceps Corda', muscleGroup: 'Tríceps', icon: '💪', weight: 25, reps: 12, sets: 3 },
  { id: '18', name: 'Tríceps Testa', muscleGroup: 'Tríceps', icon: '💪', weight: 25, reps: 10, sets: 3 },
  { id: '19', name: 'Panturrilha em Pé', muscleGroup: 'Panturrilha', icon: '🏋️', weight: 100, reps: 15, sets: 4 },
];

export const muscleGroups = ['Todos', 'Peito', 'Costas', 'Pernas', 'Ombro', 'Bíceps', 'Tríceps', 'Panturrilha'];

export const weekPlan: DayPlan[] = [
  { dayOfWeek: 'Seg', dayNumber: 20, workout: 'Peito & Tríceps', isScheduled: true },
  { dayOfWeek: 'Ter', dayNumber: 21, workout: 'Costas & Bíceps', isScheduled: true },
  { dayOfWeek: 'Qua', dayNumber: 22, workout: 'Pernas', isScheduled: true },
  { dayOfWeek: 'Qui', dayNumber: 23, workout: 'Ombro', isScheduled: true },
  { dayOfWeek: 'Sex', dayNumber: 24, workout: null, isScheduled: false },
  { dayOfWeek: 'Sáb', dayNumber: 25, workout: 'Full Body', isScheduled: true },
  { dayOfWeek: 'Dom', dayNumber: 26, workout: null, isScheduled: false },
];

export const muscleBalance: MuscleBalance[] = [
  { muscle: 'Peito', level: 90, status: 'Alto' },
  { muscle: 'Costas', level: 85, status: 'Alto' },
  { muscle: 'Ombro', level: 60, status: 'OK' },
  { muscle: 'Bíceps', level: 55, status: 'OK' },
  { muscle: 'Tríceps', level: 50, status: 'OK' },
  { muscle: 'Quadríceps', level: 45, status: 'OK' },
  { muscle: 'Isquiotibiais', level: 20, status: 'Baixo' },
  { muscle: 'Glúteo', level: 15, status: 'Baixo' },
  { muscle: 'Panturrilha', level: 40, status: 'OK' },
  { muscle: 'Core', level: 50, status: 'OK' },
];

export const volumeData: VolumeDay[] = [
  { day: 'Ter', volume: 5.2 },
  { day: 'Qua', volume: 6.8 },
  { day: 'Qui', volume: 4.5 },
  { day: 'Sex', volume: 7.1 },
  { day: 'Sáb', volume: 5.0 },
  { day: 'Dom', volume: 3.0 },
];

export const weeklyVolume = {
  total: 31.6,
  unit: 'toneladas',
  change: '+12%',
};

export const insightData: InsightData = {
  message: 'Você bateu 3 PRs essa semana! Volume de peito acima da média. Que tal focar em mobilidade e posterior amanhã? 🎯',
  highlight: '3 PRs essa semana!',
};

export const muscleRadarData = {
  labels: ['Peito', 'Tríceps', 'Ombro', 'Costas', 'Bíceps', 'Core'],
  values: [0.9, 0.7, 0.4, 0.3, 0.5, 0.2],
};
