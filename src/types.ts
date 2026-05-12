export type Gender = 'masculino' | 'feminino';
export type ActivityLevel = 'sedentario' | 'leve' | 'moderado' | 'ativo' | 'muito_ativo';
export type Goal = 'emagrecer' | 'ganhar_massa' | 'definir' | 'manter' | 'saude';
export type TrainingLevel = 'iniciante' | 'intermediario' | 'avancado';
export type TrainingLocation = 'academia' | 'casa' | 'ar_livre' | 'misto';

export interface UserProfile {
  name: string;
  age: number;
  gender: Gender;
  height: number; // in cm
  weight: number; // in kg
  targetWeight: number;
  activityLevel: ActivityLevel;
  goal: Goal;
  trainingLevel: TrainingLevel;
  trainingFrequency: number;
  trainingLocation: TrainingLocation;
  trainingTime?: string;
  mealsPerDay: number;
  restrictions: string[];
  dislikedFoods: string[];
  
  // Calculated stats
  tmb: number;
  get: number;
  targetCalories: number;
  macros: {
    protein: number;
    carbs: number;
    fats: number;
  };
  waterGoal: number;
}

export interface Food {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
  unit: string; // 'g', 'ml', 'unidade'
  amount: number;
}

export interface Meal {
  id: string;
  name: string;
  time: string;
  foods: Food[];
}

export interface DailyLog {
  date: string;
  meals: Meal[];
  waterIntake: number; // in ml
  weight?: number;
  sleepHours?: number;
  sleepQuality?: number; // 1-5
  workoutDone: boolean;
  mood?: number; // 1-5
  hunger?: number; // 1-5
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  sets: number;
  reps: string;
  weight: number;
  rest: number; // seconds
  notes?: string;
  completed?: boolean;
  videoUrl?: string;
  imageUrl?: string;
}

export interface Workout {
  id: string;
  name: string;
  type: string; // 'A', 'B', 'C', etc.
  exercises: Exercise[];
}

export interface Habit {
  id: string;
  name: string;
  completed: boolean;
}
