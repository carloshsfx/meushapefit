import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Workout, Exercise } from '../types';
import { 
  X, Check, Play, SkipForward, Clock, 
  Dumbbell, TrendingUp, ChevronLeft, ChevronRight,
  Monitor, Info, Trophy, AlertCircle, Video
} from 'lucide-react';
import { cn } from '../lib/utils';

interface ActiveWorkoutProps {
  workout: Workout;
  onFinish: (data?: any) => void;
  onClose: () => void;
}

export function ActiveWorkout({ workout, onFinish, onClose }: ActiveWorkoutProps) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentSetIndex, setCurrentSetIndex] = useState(0);
  const [exercises, setExercises] = useState<Exercise[]>(
    workout.exercises.map(ex => ({ ...ex }))
  );
  const [timer, setTimer] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [restTimer, setRestTimer] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [sessionHistory, setSessionHistory] = useState<{ exerciseId: string, setIndex: number, reps: number | string, weight: number }[]>([]);

  const currentExercise = exercises[currentExerciseIndex];
  const totalSets = currentExercise.sets;

  useEffect(() => {
    let interval: any;
    if (!showSummary) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
        if (isResting && restTimer > 0) {
          setRestTimer(prev => prev - 1);
        } else if (isResting && restTimer === 0) {
          setIsResting(false);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [showSummary, isResting, restTimer]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs > 0 ? hrs + ':' : ''}${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCompleteSet = () => {
    setSessionHistory(prev => [
      ...prev,
      { exerciseId: currentExercise.id, setIndex: currentSetIndex, reps: currentExercise.reps, weight: currentExercise.weight }
    ]);

    if (currentSetIndex < totalSets - 1) {
      setCurrentSetIndex(prev => prev + 1);
      if (currentExercise.rest > 0) {
        setIsResting(true);
        setRestTimer(currentExercise.rest);
      }
    } else {
      if (currentExerciseIndex < exercises.length - 1) {
        setCurrentExerciseIndex(prev => prev + 1);
        setCurrentSetIndex(0);
        if (currentExercise.rest > 0) {
          setIsResting(true);
          setRestTimer(currentExercise.rest);
        }
      } else {
        setShowSummary(true);
      }
    }
  };

  const updateCurrentEx = (field: keyof Exercise, value: any) => {
    const updated = [...exercises];
    updated[currentExerciseIndex] = { ...updated[currentExerciseIndex], [field]: value };
    setExercises(updated);
  };

  if (showSummary) {
    return (
      <div className="fixed inset-0 z-[100] bg-bg-dark flex items-center justify-center p-6 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-lg bg-card-dark border border-border-dark rounded-[2.5rem] p-8 text-center space-y-8"
        >
          <div className="w-24 h-24 bg-brand text-black rounded-3xl mx-auto flex items-center justify-center rotate-6 shadow-2xl shadow-brand/40">
            <Trophy className="w-12 h-12" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-4xl font-display italic">TREINO CONCLUÍDO!</h2>
            <p className="text-neutral-400">Você destruiu no {workout.name} hoje.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-neutral-900/50 p-4 rounded-3xl border border-neutral-800">
              <p className="text-[10px] text-neutral-500 font-black uppercase tracking-widest mb-1">Duração Total</p>
              <p className="text-2xl font-black text-brand italic">{formatTime(timer)}</p>
            </div>
            <div className="bg-neutral-900/50 p-4 rounded-3xl border border-neutral-800">
              <p className="text-[10px] text-neutral-500 font-black uppercase tracking-widest mb-1">Exercícios</p>
              <p className="text-2xl font-black text-white italic">{exercises.length}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-neutral-500 uppercase tracking-widest">Resumo da Ficha</h3>
            <div className="space-y-2">
              {exercises.map((ex, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-neutral-900 rounded-xl border border-neutral-800/50">
                  <span className="text-sm font-medium">{ex.name}</span>
                  <Check className="w-4 h-4 text-brand" />
                </div>
              ))}
            </div>
          </div>

          <button onClick={() => onFinish({
            workoutId: workout.id,
            workoutName: workout.name,
            duration: timer,
            exercisesCompleted: exercises.length,
            history: sessionHistory
          })} className="btn-primary w-full py-4 text-lg">
            Finalizar e Salvar
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-bg-dark flex flex-col">
      {/* Header */}
      <header className="p-6 flex items-center justify-between border-b border-border-dark">
        <button onClick={onClose} className="p-2 text-neutral-400 hover:text-white bg-neutral-900 rounded-xl">
          <X className="w-6 h-6" />
        </button>
        <div className="text-center">
          <p className="text-[10px] font-black uppercase tracking-widest text-brand italic">{workout.name}</p>
          <p className="text-xl font-display italic leading-none">{formatTime(timer)}</p>
        </div>
        <div className="flex items-center gap-2 bg-neutral-900 px-3 py-1.5 rounded-xl border border-border-dark">
          <Check className="w-4 h-4 text-brand" />
          <span className="text-sm font-bold">{currentExerciseIndex + 1}/{exercises.length}</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 space-y-8">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentExerciseIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            {/* Visual/Image area */}
            <div className="aspect-video w-full bg-neutral-900 rounded-[2rem] border border-border-dark overflow-hidden relative group">
              {currentExercise.imageUrl ? (
                <img src={currentExercise.imageUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-neutral-800">
                  <Video className="w-16 h-16 mb-4 opacity-20" />
                  <p className="font-bold text-sm">Sem demonstração disponível</p>
                </div>
              )}
              
              {currentExercise.videoUrl && (
                 <a 
                  href={currentExercise.videoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 hover:bg-brand hover:text-black transition-all"
                >
                  <Monitor className="w-4 h-4" /> Assistir Vídeo
                </a>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="text-4xl font-display italic mb-2">{currentExercise.name}</h2>
                <div className="flex gap-2">
                  <span className="text-[10px] bg-brand text-black px-2 py-0.5 rounded font-black italic uppercase">{currentExercise.muscleGroup}</span>
                  {currentExercise.notes && (
                    <div className="flex items-center gap-1 text-[10px] text-neutral-500 uppercase font-black">
                      <Info className="w-3 h-3" /> {currentExercise.notes}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-neutral-900/50 p-4 rounded-3xl border border-neutral-800 text-center relative overflow-hidden">
                  <p className="text-[10px] text-neutral-500 font-black uppercase mb-1">Série Atual</p>
                  <p className="text-2xl font-black italic">{currentSetIndex + 1} de {currentExercise.sets}</p>
                </div>
                <div className="bg-neutral-900/40 p-4 rounded-3xl border border-neutral-800 text-center">
                  <p className="text-[10px] text-neutral-500 font-black uppercase mb-1">Reps</p>
                  <input 
                    type="text" 
                    value={currentExercise.reps}
                    onChange={(e) => updateCurrentEx('reps', e.target.value)}
                    className="w-full bg-transparent text-2xl font-black italic text-center outline-none border-b border-brand/0 focus:border-brand/40"
                  />
                </div>
                <div className="bg-neutral-900/30 p-4 rounded-3xl border border-neutral-800 text-center">
                  <p className="text-[10px] text-neutral-500 font-black uppercase mb-1">Carga (kg)</p>
                  <input 
                    type="number" 
                    value={currentExercise.weight}
                    onChange={(e) => updateCurrentEx('weight', Number(e.target.value))}
                    className="w-full bg-transparent text-2xl font-black italic text-center outline-none border-b border-brand/0 focus:border-brand/40 text-brand"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Controls */}
      <footer className="p-6 bg-neutral-900/50 backdrop-blur-md border-t border-border-dark space-y-6">
        {isResting && (
          <div className="flex items-center justify-between bg-brand/10 border border-brand/30 p-4 rounded-2xl animate-pulse">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-brand" />
              <span className="text-sm font-bold text-brand uppercase italic">Descanse: {restTimer}s</span>
            </div>
            <button onClick={() => setIsResting(false)} className="text-white font-black text-xs uppercase tracking-widest">Pular ➔</button>
          </div>
        )}

        <div className="flex gap-4">
          <button 
            disabled={currentExerciseIndex === 0}
            onClick={() => setCurrentExerciseIndex(prev => prev - 1)}
            className="w-16 h-16 bg-neutral-800 rounded-2xl flex items-center justify-center disabled:opacity-30"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          
          <button 
            onClick={handleCompleteSet}
            className="flex-1 h-16 bg-brand text-black rounded-2xl font-black uppercase italic text-lg tracking-tighter flex items-center justify-center gap-2 shadow-xl shadow-brand/20 active:scale-95 transition-all"
          >
           {currentSetIndex === totalSets - 1 && currentExerciseIndex === exercises.length - 1 ? 'Concluir Treino' : 'Concluir Série'} <Check className="w-6 h-6 stroke-[3]" />
          </button>
        </div>
      </footer>
    </div>
  );
}
