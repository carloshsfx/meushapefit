/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Sidebar, BottomNav } from './components/Navigation';
import { LandingPage } from './pages/LandingPage';
import { Onboarding } from './pages/Onboarding';
import { Dashboard } from './pages/Dashboard';
import { WorkoutArea } from './pages/WorkoutArea';
import { NutritionArea } from './pages/NutritionArea';
import { ProgressEvolution } from './pages/ProgressEvolution';
import { CoachChat } from './pages/CoachChat';
import { CalculatorFitness } from './pages/CalculatorFitness';
import { ShoppingList } from './pages/ShoppingList';
import { ActiveWorkout } from './pages/ActiveWorkout';
import { CreateWorkout } from './pages/CreateWorkout';
import { Plans } from './pages/Plans';
import { DailyCheckIn } from './components/DailyCheckIn';
import { useLocalStorage } from './hooks/useLocalStorage';
import { cn } from './lib/utils';
import { UserProfile, DailyLog, Habit, Workout, Food } from './types';
import { Menu, Bell, User as UserIcon, Calculator, ShoppingBag, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAZILIAN_FOODS } from './data/mockData';
import { SafetyBanner } from './components/SafetyBanner';

export default function App() {
  const [profile, setProfile] = useLocalStorage<UserProfile | null>('user_profile', null);
  const [onboardingFinished, setOnboardingFinished] = useLocalStorage<boolean>('onboarding_finished', false);
  const [started, setStarted] = useState(false);
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [activeWorkout, setActiveWorkout] = useState<Workout | null>(null);
  const [showCreateWorkout, setShowCreateWorkout] = useState(false);
  const [workoutToEdit, setWorkoutToEdit] = useState<Workout | undefined>(undefined);
  
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  // Daily Log State
  const [dailyLog, setDailyLog] = useLocalStorage<DailyLog>('daily_log_today', {
    date: new Date().toISOString().split('T')[0],
    meals: [
      { id: 'm1', name: 'Café da Manhã', time: '08:00', foods: [BRAZILIAN_FOODS[14], BRAZILIAN_FOODS[15]] },
      { id: 'm2', name: 'Almoço', time: '12:30', foods: [BRAZILIAN_FOODS[0], BRAZILIAN_FOODS[1], BRAZILIAN_FOODS[2]] },
      { id: 'm3', name: 'Lanche', time: '16:00', foods: [BRAZILIAN_FOODS[10]] },
      { id: 'm4', name: 'Jantar', time: '20:00', foods: [] },
    ],
    waterIntake: 1250,
    workoutDone: false,
    sleepHours: 7.5,
    sleepQuality: 4
  });

  const [habits, setHabits] = useLocalStorage<Habit[]>('habits', [
    { id: 'h1', name: 'Beber 2.5L de Água', completed: true },
    { id: 'h2', name: 'Bater Meta de Proteína', completed: false },
    { id: 'h3', name: 'Treinar Hoje', completed: false },
    { id: 'h4', name: 'Dormir 7h+', completed: true },
  ]);

  const [workouts, setWorkouts] = useLocalStorage<Workout[]>('workouts', [
    {
      id: 'w1', name: 'Treino A - Peito/Tríceps', type: 'A', exercises: [
        { id: 'e1', name: 'Supino Reto', muscleGroup: 'Peito', sets: 4, reps: '8-12', weight: 60, rest: 90 },
        { id: 'e2', name: 'Supino Inclinado', muscleGroup: 'Peito', sets: 3, reps: '10-12', weight: 50, rest: 90 },
        { id: 'e3', name: 'Crucifixo Máquina', muscleGroup: 'Peito', sets: 3, reps: '12-15', weight: 40, rest: 60 },
        { id: 'e4', name: 'Tríceps Corda', muscleGroup: 'Tríceps', sets: 4, reps: '12-15', weight: 25, rest: 60 },
      ]
    },
    {
      id: 'w2', name: 'Treino B - Costas/Bíceps', type: 'B', exercises: [
        { id: 'e5', name: 'Puxada Alta', muscleGroup: 'Costas', sets: 4, reps: '8-12', weight: 55, rest: 90 },
        { id: 'e6', name: 'Remada Baixa', muscleGroup: 'Costas', sets: 3, reps: '10-12', weight: 50, rest: 90 },
        { id: 'e7', name: 'Rosca Direta', muscleGroup: 'Bíceps', sets: 4, reps: '10-12', weight: 30, rest: 60 },
      ]
    }
  ]);

  const [measurements, setMeasurements] = useLocalStorage<{ date: string, weight: number, waist: number, chest: number, arms: number, legs: number }[]>('measurements', [
    { date: '2026-01-15', weight: 85, waist: 88, chest: 102, arms: 37, legs: 60 },
    { date: '2026-02-15', weight: 83.5, waist: 86, chest: 103, arms: 37.5, legs: 61 },
    { date: '2026-03-15', weight: 81, waist: 84, chest: 104, arms: 38, legs: 62 },
    { date: '2026-04-15', weight: 79.5, waist: 83, chest: 105, arms: 38, legs: 62 },
    { date: '2026-05-15', weight: 78, waist: 82, chest: 105, arms: 38.5, legs: 63 }
  ]);

  const [workoutHistory, setWorkoutHistory] = useLocalStorage<any[]>('workout_history', []);
  const [dailyCheckins, setDailyCheckins] = useLocalStorage<any[]>('daily_checkins', []);

  const [photos, setPhotos] = useLocalStorage<{ date: string, weight: number, url: string, note?: string }[]>('photos', [
    { date: '2026-01-15', weight: 85, url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&auto=format&fit=crop&q=60' },
    { date: '2026-05-15', weight: 78, url: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&auto=format&fit=crop&q=60' }
  ]);


  // Handlers
  const handleHabitToggle = (id: string) => {
    setHabits(prev => prev.map(h => h.id === id ? { ...h, completed: !h.completed } : h));
  };

  const handleWaterAdd = (amount: number) => {
    setDailyLog(prev => ({ ...prev, waterIntake: prev.waterIntake + amount }));
  };

  const handleOnboardingFinish = (p: UserProfile) => {
    setProfile(p);
    setOnboardingFinished(true);
    setCurrentPage('dashboard');
  };

  const handleCheckInComplete = (stats: any) => {
    setShowCheckIn(false);
    const checkin = {
      ...stats,
      date: new Date().toISOString()
    };
    
    setDailyCheckins(prev => [...(prev || []), checkin]);
    
    setDailyLog(prev => ({ 
      ...prev, 
      workoutDone: stats.trained,
      sleepHours: stats.sleep
    }));
    
    setHabits(prev => prev.map(h => {
      if (h.id === 'h1' && stats.waterMet) return { ...h, completed: true };
      if (h.id === 'h2' && stats.proteinMet) return { ...h, completed: true };
      if (h.id === 'h3' && stats.trained) return { ...h, completed: true };
      return h;
    }));
  };

  const handleAddWorkout = (workout: Workout) => {
    setWorkouts(prev => {
      const exists = prev.find(w => w.id === workout.id);
      if (exists) {
        return prev.map(w => w.id === workout.id ? workout : w);
      }
      return [...prev, workout];
    });
    setShowCreateWorkout(false);
    setWorkoutToEdit(undefined);
  };

  const handleDeleteWorkout = (id: string) => {
    if (confirm('Deseja excluir este treino?')) {
      setWorkouts(prev => prev.filter(w => w.id !== id));
    }
  };

  const handleEditWorkout = (workout: Workout) => {
    setWorkoutToEdit(workout);
    setShowCreateWorkout(true);
  };

  const handleFinishWorkout = (sessionData?: any) => {
    if (sessionData) {
      setWorkoutHistory(prev => [...(prev || []), { ...sessionData, date: new Date().toISOString() }]);
    }
    setDailyLog(prev => ({ ...prev, workoutDone: true }));
    setHabits(prev => prev.map(h => h.id === 'h3' ? { ...h, completed: true } : h));
    setActiveWorkout(null);
  };

  const handleAddFood = (mealId: string, food: Food) => {
    setDailyLog(prev => ({
      ...prev,
      meals: prev.meals.map(m => m.id === mealId ? { ...m, foods: [...m.foods, food] } : m)
    }));
  };

  const handleRemoveFood = (mealId: string, foodIndex: number) => {
    setDailyLog(prev => ({
      ...prev,
      meals: prev.meals.map(m => m.id === mealId ? { ...m, foods: m.foods.filter((_, i) => i !== foodIndex) } : m)
    }));
  };

  const handleCreateMeal = (name: string, time: string) => {
    setDailyLog(prev => ({
      ...prev,
      meals: [...prev.meals, { id: Math.random().toString(36).substr(2, 9), name, time, foods: [] }]
    }));
  };

  const handleResetData = () => {
    if (confirm('Tem certeza que deseja resetar todos os dados? Esta ação não pode ser desfeita.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const currentWorkout = workouts?.[0]; // For now, we can pick the first one or logic it based on day

  // Rendering
  if (!onboardingFinished || !profile) {
    if (!started) return <LandingPage onStart={() => setStarted(true)} />;
    return <Onboarding onFinish={handleOnboardingFinish} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return (
        <Dashboard 
          user={profile} 
          dailyLog={dailyLog} 
          habits={habits || []} 
          onHabitToggle={handleHabitToggle} 
          onWaterAdd={handleWaterAdd} 
          onStartWorkout={() => setActiveWorkout(currentWorkout || null)} 
          nextWorkout={currentWorkout}
          measurements={measurements}
          workoutHistory={workoutHistory}
        />
      );
      case 'workouts': return <WorkoutArea workouts={workouts || []} onStartWorkout={setActiveWorkout} onAddWorkout={() => { setWorkoutToEdit(undefined); setShowCreateWorkout(true); }} onDeleteWorkout={handleDeleteWorkout} onEditWorkout={handleEditWorkout} />;
      case 'nutrition': return <NutritionArea user={profile} dailyLog={dailyLog} onAddFood={handleAddFood} onRemoveFood={handleRemoveFood} onCreateMeal={handleCreateMeal} onGoToCoach={() => setCurrentPage('coach')} />;
      case 'progress': return (
        <ProgressEvolution 
          user={profile} 
          measurements={measurements || []} 
          photos={photos || []}
          onAddMeasurement={(m) => setMeasurements(prev => [...(prev || []), m])}
          onAddPhoto={(p) => setPhotos(prev => [...(prev || []), p])}
        />
      );
      case 'coach': return <CoachChat user={profile} dailyLog={dailyLog} workouts={workouts || []} />;
      case 'calculator': return <CalculatorFitness />;
      case 'shopping': return <ShoppingList />;
      case 'plans': return <Plans />;
      default: return <Dashboard user={profile} dailyLog={dailyLog} habits={habits || []} onHabitToggle={handleHabitToggle} onWaterAdd={handleWaterAdd} onStartWorkout={() => setActiveWorkout(workouts?.[0] || null)} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-bg-dark">
      <Sidebar 
        currentPage={currentPage} 
        setPage={setCurrentPage} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
      />

      <main className="flex-1 lg:ml-64 relative">
        {/* Top Header */}
        <div className="sticky top-0 z-30 p-4 lg:p-6 bg-bg-dark/80 backdrop-blur-md border-b border-border-dark flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-neutral-400 hover:text-white transition-all"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden lg:block">
              <span className="text-xs font-black uppercase text-brand tracking-widest italic">Área Premium</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentPage('shopping')}
              className={cn("p-2 text-neutral-400 hover:text-white transition-all", currentPage === 'shopping' && "text-brand")}
            >
              <ShoppingBag className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setCurrentPage('calculator')}
              className={cn("p-2 text-neutral-400 hover:text-white transition-all", currentPage === 'calculator' && "text-brand")}
            >
              <Calculator className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setShowCheckIn(true)}
              className="p-2 text-neutral-400 hover:text-white transition-all relative"
            >
              <Bell className="w-5 h-5" />
              <div className="absolute top-2 right-2 w-2 h-2 bg-brand rounded-full" />
            </button>
            <div className="relative">
              <button 
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center gap-2 p-1 pl-3 bg-neutral-900 border border-border-dark rounded-full hover:bg-neutral-800 transition-all font-sans"
              >
                <span className="text-xs font-bold hidden sm:block">{profile?.name || "Usuário"}</span>
                <div className="w-8 h-8 rounded-full bg-brand/20 text-brand flex items-center justify-center">
                  <UserIcon className="w-4 h-4" />
                </div>
              </button>

              <AnimatePresence>
                {isProfileMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-48 bg-neutral-900 border border-border-dark rounded-2xl shadow-xl z-50 overflow-hidden"
                  >
                    <div className="p-2 space-y-1">
                      <button 
                        onClick={() => { setCurrentPage('onboarding'); setOnboardingFinished(false); setIsProfileMenuOpen(false); }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-xl transition-all"
                      >
                        <UserIcon className="w-4 h-4" /> Editar Perfil
                      </button>
                      <button 
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-xl transition-all"
                      >
                        <Bell className="w-4 h-4" /> Configurações
                      </button>
                      <div className="h-px bg-border-dark my-1" />
                      <button 
                        onClick={handleResetData}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-500 hover:bg-red-500/10 rounded-xl transition-all font-bold"
                      >
                        <Trash2 className="w-4 h-4" /> Resetar Dados
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 lg:p-8 max-w-7xl mx-auto">
          <SafetyBanner />
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <BottomNav currentPage={currentPage} setPage={setCurrentPage} />

      {showCheckIn && <DailyCheckIn onComplete={handleCheckInComplete} onClose={() => setShowCheckIn(false)} />}
      {activeWorkout && (
        <ActiveWorkout 
          workout={activeWorkout} 
          onFinish={handleFinishWorkout}
          onClose={() => setActiveWorkout(null)} 
        />
      )}
      {showCreateWorkout && (
        <CreateWorkout 
          initialData={workoutToEdit}
          onSave={handleAddWorkout}
          onClose={() => { setShowCreateWorkout(false); setWorkoutToEdit(undefined); }}
        />
      )}
    </div>
  );
}


