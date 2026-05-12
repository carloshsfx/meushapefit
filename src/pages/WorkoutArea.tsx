import { useState } from 'react';
import { Dumbbell, Plus, Search, ChevronRight, Activity, Filter, Trash2, Edit2, CheckCircle2, Play } from 'lucide-react';
import { Workout, Exercise } from '../types';
import { Card } from '../components/UI';
import { cn } from '../lib/utils';

export function WorkoutArea({ 
  workouts, 
  onStartWorkout, 
  onAddWorkout,
  onDeleteWorkout,
  onEditWorkout
}: { 
  workouts: Workout[], 
  onStartWorkout: (w: Workout) => void, 
  onAddWorkout: () => void,
  onDeleteWorkout: (id: string) => void,
  onEditWorkout: (w: Workout) => void
}) {
  const [activeTab, setActiveTab] = useState<'meus' | 'explorar'>('meus');

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-display italic">Seus <span className="text-brand">Treinos</span></h2>
          <p className="text-neutral-400">Gerencie suas fichas e evolua suas cargas.</p>
        </div>
        <button 
          onClick={onAddWorkout}
          className="w-12 h-12 bg-brand text-black rounded-full flex items-center justify-center shadow-lg shadow-brand/20"
        >
          <Plus className="w-6 h-6" />
        </button>
      </header>

      {/* Tabs */}
      <div className="flex bg-neutral-900 p-1 rounded-xl w-full max-w-sm">
        <button 
          onClick={() => setActiveTab('meus')}
          className={cn("flex-1 py-2 px-4 rounded-lg text-sm font-bold transition-all", activeTab === 'meus' ? "bg-neutral-800 text-white" : "text-neutral-500")}
        >
          Meus Planos
        </button>
        <button 
          onClick={() => setActiveTab('explorar')}
          className={cn("flex-1 py-2 px-4 rounded-lg text-sm font-bold transition-all", activeTab === 'explorar' ? "bg-neutral-800 text-white" : "text-neutral-500")}
        >
          Explorar
        </button>
      </div>

      {activeTab === 'meus' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(workouts || []).map((workout) => (
            <Card key={workout?.id || Math.random()} className="group hover:border-brand/30 transition-all cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-brand/10 text-brand rounded-xl flex items-center justify-center group-hover:bg-brand group-hover:text-black transition-all">
                    <Dumbbell className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{workout?.name || 'Sem nome'}</h4>
                    <span className="text-[10px] bg-neutral-800 px-2 py-0.5 rounded uppercase font-black text-neutral-400 tracking-wider">
                      Tipo {workout?.type || 'A'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={(e) => { e.stopPropagation(); workout?.id && onDeleteWorkout(workout.id); }}
                    className="text-neutral-500 hover:text-red-500 p-2"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <button className="text-neutral-500 hover:text-white p-2">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="space-y-2 mb-6">
                {(workout?.exercises || []).slice(0, 3).map(ex => (
                  <div key={ex?.id || Math.random()} className="flex justify-between text-sm text-neutral-400">
                    <span>{ex?.name || 'Exercício'}</span>
                    <span className="text-white font-medium">{ex?.sets || 0}x{ex?.reps || '0'}</span>
                  </div>
                ))}
                {workout?.exercises && workout.exercises.length > 3 && (
                  <p className="text-[10px] text-neutral-500 font-bold italic">+{workout.exercises.length - 3} exercícios...</p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => workout && onStartWorkout(workout)}
                  className="btn-primary flex-1 py-2 text-sm"
                >
                  <Play className="w-4 h-4 fill-current" /> Começar
                </button>
                <button 
                  onClick={() => workout && onEditWorkout(workout)}
                  className="btn-secondary px-3 py-2"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>
            </Card>
          ))}
          <button 
            onClick={onAddWorkout}
            className="card border-dashed border-neutral-700 bg-transparent flex flex-col items-center justify-center gap-3 py-10 opacity-60 hover:opacity-100 hover:border-brand/40 transition-all group"
          >
            <div className="w-12 h-12 rounded-full border-2 border-neutral-700 flex items-center justify-center group-hover:border-brand group-hover:bg-brand/10 group-hover:text-brand">
              <Plus className="w-6 h-6" />
            </div>
            <p className="font-bold text-neutral-400 group-hover:text-white">Criar Nova Ficha</p>
          </button>
        </div>
      ) : (
        <div className="text-center py-20">
          <Search className="w-12 h-12 text-neutral-800 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">Explore Treinos da Comunidade</h3>
          <p className="text-neutral-500 max-w-xs mx-auto">Em breve você poderá baixar treinos criados por outros usuários e coaches.</p>
        </div>
      )}
    </div>
  );
}
