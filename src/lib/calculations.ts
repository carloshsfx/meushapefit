import { UserProfile, Gender, ActivityLevel, Goal } from '../types';

export const calculateTMB = (weight: number, height: number, age: number, gender: Gender): number => {
  // Mifflin-St Jeor Equation
  if (gender === 'masculino') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
};

export const getActivityFactor = (level: ActivityLevel): number => {
  const factors = {
    sedentario: 1.2,
    leve: 1.375,
    moderado: 1.55,
    ativo: 1.725,
    muito_ativo: 1.9,
  };
  return factors[level];
};

export const calculateGET = (tmb: number, level: ActivityLevel): number => {
  return Math.round(tmb * getActivityFactor(level));
};

export const calculateTargetCalories = (get: number, goal: Goal): number => {
  switch (goal) {
    case 'emagrecer': return Math.round(get * 0.82); // ~18% deficit
    case 'definir': return Math.round(get * 0.9); // ~10% deficit
    case 'ganhar_massa': return Math.round(get * 1.1); // ~10% surplus
    case 'manter': return get;
    case 'saude': return get;
    default: return get;
  }
};

export const calculateMacros = (weight: number, calories: number, goal: Goal) => {
  let proteinPerKg = 2.0;
  let fatPerKg = 0.8;

  if (goal === 'ganhar_massa') {
    proteinPerKg = 2.2;
    fatPerKg = 1.0;
  } else if (goal === 'emagrecer') {
    proteinPerKg = 2.4; // High protein to preserve muscle
    fatPerKg = 0.7;
  }

  const protein = Math.round(weight * proteinPerKg);
  const fats = Math.round(weight * fatPerKg);
  const proteinCalories = protein * 4;
  const fatCalories = fats * 9;
  const carbsCalories = calories - proteinCalories - fatCalories;
  const carbs = Math.max(0, Math.round(carbsCalories / 4));

  return { protein, carbs, fats };
};

export const calculateWaterGoal = (weight: number): number => {
  return Math.round(weight * 35); // 35ml per kg
};

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};

export const formatNumber = (value: number) => {
  return new Intl.NumberFormat('pt-BR').format(value);
};
