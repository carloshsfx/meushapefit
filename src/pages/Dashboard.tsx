import { motion } from 'motion/react';
import { UserProfile, DailyLog, Habit, Workout } from '../types';
import { Card, ProgressBar } from '../components/UI';
import { Flame, Droplets, Dumbbell, Moon, TrendingUp, Calendar, CheckCircle2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  user: UserProfile;
  dailyLog: DailyLog;
  habits: Habit[];
  onHabitToggle: (id: string) => void;
  onWaterAdd: (amount: number) => void;
  onStartWorkout: () => void;
  nextWorkout?: Workout;
  measurements?: any[];
  workoutHistory?: any[];
}

export function Dashboard({ user, dailyLog, habits, onHabitToggle, onWaterAdd, onStartWorkout, nextWorkout, measurements, workoutHistory }: DashboardProps) {
  // Ensure we have some safe defaults if user is missing (though App should prevent this)
  const safeUser = user || { name: 'Usuário', weight: 80, targetCalories: 2000, macros: { protein: 150, carbs: 200, fats: 70 }, waterGoal: 2500 };
  const safeDailyLog = dailyLog || { meals: [], waterIntake: 0 };
  const safeHabits = habits || [];

  const currentMacros = {
    protein: (safeDailyLog.meals || []).reduce((acc, meal) => acc + (meal?.foods || []).reduce((fAcc, f) => fAcc + (f.protein * (f.amount/100)), 0), 0),
    carbs: (safeDailyLog.meals || []).reduce((acc, meal) => acc + (meal?.foods || []).reduce((fAcc, f) => fAcc + (f.carbs * (f.amount/100)), 0), 0),
    fats: (safeDailyLog.meals || []).reduce((acc, meal) => acc + (meal?.foods || []).reduce((fAcc, f) => fAcc + (f.fats * (f.amount/100)), 0), 0),
    calories: (safeDailyLog.meals || []).reduce((acc, meal) => acc + (meal?.foods || []).reduce((fAcc, f) => fAcc + (f.calories * (f.amount/100)), 0), 0),
  };

  const weightData = measurements && measurements.length > 0 
    ? measurements.slice(-5).map(m => ({
        day: new Date(m.date).toLocaleDateString('pt-BR', { weekday: 'short' }),
        weight: m.weight
      }))
    : [
        { day: '---', weight: safeUser.weight }
      ];

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      {/* Header Summary */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-display italic">Olá, <span className="text-brand">{safeUser.name || 'Usuário'}</span>!</h2>
          <p className="text-neutral-400">Hoje é um ótimo dia para evoluir.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-neutral-900 rounded-full border border-border-dark">
          <Calendar className="w-4 h-4 text-brand" />
          <span className="text-sm font-medium">{new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Calorie Card */}
        <Card className="col-span-1 md:col-span-2 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
                <Flame className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <h4 className="font-bold">Energia Diária</h4>
                <p className="text-xs text-neutral-500">Meta: {user.targetCalories} kcal</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-neutral-800" />
                <circle 
                  cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="12" fill="transparent" 
                  strokeDasharray={2 * Math.PI * 58} 
                  strokeDashoffset={2 * Math.PI * 58 * (1 - Math.min(1, currentMacros.calories / user.targetCalories))} 
                  className="text-orange-500 transition-all duration-1000" 
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black">{Math.round(currentMacros.calories)}</span>
                <span className="text-[10px] text-neutral-500 uppercase font-bold">Consumidas</span>
              </div>
            </div>
            <div className="flex-1 space-y-4">
              <ProgressBar label="Gordura" value={Math.round(currentMacros.fats)} max={user.macros.fats} unit="g" color="bg-yellow-500" />
              <ProgressBar label="Proteína" value={Math.round(currentMacros.protein)} max={user.macros.protein} unit="g" color="bg-red-500" />
              <ProgressBar label="Carboidratos" value={Math.round(currentMacros.carbs)} max={user.macros.carbs} unit="g" color="bg-blue-500" />
            </div>
          </div>
        </Card>

        {/* Water Card */}
        <Card className="flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-4">
            <Droplets className="w-5 h-5 text-blue-400" />
            <h4 className="font-bold">Água</h4>
          </div>
          <div className="flex-1 flex flex-col justify-center items-center gap-4">
            <div className="text-4xl font-black text-blue-400">{dailyLog.waterIntake} <span className="text-sm font-normal text-neutral-500">ml</span></div>
            <ProgressBar value={dailyLog.waterIntake} max={user.waterGoal} color="bg-blue-400" />
            <div className="flex gap-2 w-full">
              <button onClick={() => onWaterAdd(250)} className="flex-1 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 py-2 rounded-lg text-xs font-bold transition-all">+250ml</button>
              <button onClick={() => onWaterAdd(500)} className="flex-1 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 py-2 rounded-lg text-xs font-bold transition-all">+500ml</button>
            </div>
          </div>
        </Card>

        {/* Workout Card */}
        <Card className="flex flex-col justify-between bg-brand/5 border-brand/20">
          <div className="flex items-center gap-2 mb-4">
            <Dumbbell className="w-5 h-5 text-brand" />
            <h4 className="font-bold">Próximo Treino</h4>
          </div>
          {nextWorkout ? (
            <>
              <div className="flex-1">
                <div className="text-xl font-bold mb-1 italic">{nextWorkout.name}</div>
                <p className="text-xs text-neutral-400">{nextWorkout.exercises.length} exercícios • Estimativa {nextWorkout.exercises.length * 8} min</p>
              </div>
              <button 
                onClick={onStartWorkout}
                className="btn-primary w-full py-2 mt-4 text-xs"
              >
                Iniciar Treino
              </button>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50">
              <p className="text-xs font-bold uppercase">Nenhum treino agendado</p>
            </div>
          )}
        </Card>

        {/* Progress Chart Card */}
        <Card title="Evolução de Peso" subtitle="Últimos 7 dias" className="col-span-1 lg:col-span-3">
          <div className="h-48 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} dy={10} />
                <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#161616', border: '1px solid #262626', borderRadius: '8px' }}
                  itemStyle={{ color: '#a3ff00' }}
                />
                <Line type="monotone" dataKey="weight" stroke="#a3ff00" strokeWidth={3} dot={{ fill: '#a3ff00', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Habits Checklist */}
        <Card title="Hábitos de Hoje" className="col-span-1">
          <div className="space-y-3 mt-4">
            {habits.map((habit) => (
              <button 
                key={habit.id}
                onClick={() => onHabitToggle(habit.id)}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-brand/40 transition-all text-left"
              >
                <span className={habit.completed ? "text-neutral-500 line-through" : "text-white"}>{habit.name}</span>
                {habit.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-brand" />
                ) : (
                  <div className="w-5 h-5 rounded-md border-2 border-neutral-700" />
                )}
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* AI Coach Suggestion */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card bg-gradient-to-r from-brand/20 to-blue-500/10 border-brand/30"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center border border-brand/20">
            <TrendingUp className="w-6 h-6 text-brand" />
          </div>
          <div>
            <h4 className="font-bold flex items-center gap-2">
              Dica do Coach IA
              <span className="text-[10px] bg-brand text-black px-1.5 py-0.5 rounded font-black italic">PRO</span>
            </h4>
            <p className="text-sm text-neutral-300 mt-1">
              "Você está consumindo proteína suficiente, mas sinto que sua hidratação está um pouco atrás hoje. Tente beber mais 500ml antes do treino para melhorar a performance e o pump!"
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
