import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Plus, Trash2, Dumbbell, Save, 
  ChevronRight, ChevronLeft, Type, Info, 
  Target, Video, Camera, Link as LinkIcon, Monitor
} from 'lucide-react';
import { Workout, Exercise } from '../types';
import { Card } from '../components/UI';
import { cn } from '../lib/utils';

interface CreateWorkoutProps {
  initialData?: Workout;
  onSave: (workout: Workout) => void;
  onClose: () => void;
}

export function CreateWorkout({ initialData, onSave, onClose }: CreateWorkoutProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState(initialData?.name || '');
  const [type, setType] = useState(initialData?.type || 'A');
  const [exercises, setExercises] = useState<Partial<Exercise>[]>(initialData?.exercises || [
    { id: '1', name: '', sets: 3, reps: '10-12', muscleGroup: 'Peito', weight: 0, rest: 60 }
  ]);

  const handleAddExercise = () => {
    setExercises([...exercises, { 
      id: Math.random().toString(36).substr(2, 9), 
      name: '', 
      sets: 3, 
      reps: '10-12', 
      muscleGroup: 'Peito', 
      weight: 0, 
      rest: 60 
    }]);
  };

  const handleRemoveExercise = (index: number) => {
    setExercises(exercises.filter((_, i) => i !== index));
  };

  const handleUpdateExercise = (index: number, updates: Partial<Exercise>) => {
    const newExercises = [...exercises];
    newExercises[index] = { ...newExercises[index], ...updates };
    setExercises(newExercises);
  };

  const handleSave = () => {
    if (!name.trim()) return alert('Dê um nome ao seu treino.');
    if (exercises.some(ex => !ex.name?.trim())) return alert('Todos os exercícios devem ter um nome.');
    if (exercises.some(ex => !ex.sets || ex.sets <= 0)) return alert('Séries devem ser maiores que zero.');
    
    const workout: Workout = {
      id: initialData?.id || Math.random().toString(36).substr(2, 9),
      name,
      type,
      exercises: exercises as Exercise[]
    };
    onSave(workout);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-bg-dark flex flex-col">
      <header className="p-6 flex items-center justify-between border-b border-border-dark bg-neutral-900/50 backdrop-blur-md">
        <button onClick={onClose} className="p-2 text-neutral-400 hover:text-white bg-neutral-800 rounded-xl">
          <X className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-display italic">{initialData ? 'Editar' : 'Criar'} <span className="text-brand">{initialData ? 'Ficha' : 'Nova Ficha'}</span></h2>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-2xl mx-auto space-y-8">
          {/* Step 1: Basic Info */}
          <div className="space-y-6">
             <div className="space-y-2">
                <label className="text-[10px] text-neutral-500 uppercase font-black tracking-widest px-1">Nome do Plano</label>
                <input 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Ex: Treino ABC - Hipertrofia"
                  className="w-full bg-neutral-900 border border-border-dark rounded-2xl p-4 text-lg font-bold outline-none focus:border-brand transition-all"
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                  <label className="text-[10px] text-neutral-500 uppercase font-black tracking-widest px-1">Tipo da Ficha</label>
                  <select 
                    value={type}
                    onChange={e => setType(e.target.value)}
                    className="w-full bg-neutral-900 border border-border-dark rounded-2xl p-4 font-bold outline-none focus:border-brand"
                  >
                    {['A', 'B', 'C', 'D', 'E', 'F'].map(t => <option key={t} value={t}>Ficha {t}</option>)}
                  </select>
              </div>
               <div className="space-y-2">
                  <label className="text-[10px] text-neutral-500 uppercase font-black tracking-widest px-1">Objetivo</label>
                  <div className="flex bg-neutral-900 rounded-2xl border border-border-dark p-1">
                    <button className="flex-1 py-3 text-xs font-black uppercase text-brand bg-brand/10 rounded-xl italic">Hipertrofia</button>
                  </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
               <label className="text-[10px] text-neutral-500 uppercase font-black tracking-widest">Exercícios ({exercises.length})</label>
               <button onClick={handleAddExercise} className="text-brand flex items-center gap-1 text-[10px] font-black uppercase italic">
                <Plus className="w-3 h-3" /> Adicionar
               </button>
            </div>

            <div className="space-y-4">
              {exercises.map((ex, index) => (
                <Card key={ex.id || index} className="space-y-4 relative overflow-hidden">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-4">
                      <input 
                        placeholder="Nome do Exercício"
                        value={ex.name}
                        onChange={e => handleUpdateExercise(index, { name: e.target.value })}
                        className="w-full bg-transparent border-b border-border-dark focus:border-brand text-lg font-bold pb-2 outline-none"
                      />
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <div className="space-y-1">
                          <span className="text-[10px] text-neutral-500 uppercase font-black">Séries</span>
                          <input type="number" value={ex.sets} onChange={e => handleUpdateExercise(index, { sets: Number(e.target.value) })} className="w-full bg-neutral-900 border border-border-dark rounded-xl p-2 text-sm font-bold outline-none" />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] text-neutral-500 uppercase font-black">Reps</span>
                          <input value={ex.reps} onChange={e => handleUpdateExercise(index, { reps: e.target.value })} className="w-full bg-neutral-900 border border-border-dark rounded-xl p-2 text-sm font-bold outline-none" />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] text-neutral-500 uppercase font-black">Peso (kg)</span>
                          <input type="number" value={ex.weight} onChange={e => handleUpdateExercise(index, { weight: Number(e.target.value) })} className="w-full bg-neutral-900 border border-border-dark rounded-xl p-2 text-sm font-bold outline-none" />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] text-neutral-500 uppercase font-black">Descanso (s)</span>
                          <input type="number" value={ex.rest} onChange={e => handleUpdateExercise(index, { rest: Number(e.target.value) })} className="w-full bg-neutral-900 border border-border-dark rounded-xl p-2 text-sm font-bold outline-none" />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <span className="text-[10px] text-neutral-500 uppercase font-black flex items-center gap-1">
                            <Video className="w-3 h-3" /> Vídeo / Demo (URL)
                          </span>
                          <div className="flex gap-2">
                             <input 
                              placeholder="Link do vídeo (YouTube/Drive)"
                              value={ex.videoUrl}
                              onChange={e => handleUpdateExercise(index, { videoUrl: e.target.value })}
                              className="flex-1 bg-neutral-900 border border-border-dark rounded-xl p-2 text-xs font-medium outline-none focus:border-brand"
                            />
                            <button className="w-10 h-10 bg-neutral-800 rounded-xl flex items-center justify-center text-neutral-500 hover:text-brand transition-all">
                              <Camera className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] text-neutral-500 uppercase font-black flex items-center gap-1">
                            <Monitor className="w-3 h-3" /> Foto / GIF (URL)
                          </span>
                          <input 
                            placeholder="Link da imagem/gif"
                            value={ex.imageUrl}
                            onChange={e => handleUpdateExercise(index, { imageUrl: e.target.value })}
                            className="w-full bg-neutral-900 border border-border-dark rounded-xl p-2 text-xs font-medium outline-none focus:border-brand"
                          />
                        </div>
                      </div>
                    </div>
                    <button onClick={() => handleRemoveExercise(index)} className="p-2 text-neutral-700 hover:text-red-500 ml-2">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="p-6 bg-neutral-900/80 backdrop-blur-md border-t border-border-dark">
        <button 
          onClick={handleSave}
          disabled={!name || exercises.length === 0}
          className="w-full btn-primary py-4 rounded-2xl flex items-center justify-center gap-2 text-lg disabled:opacity-50"
        >
          <Save className="w-6 h-6" /> Salvar Treino
        </button>
      </footer>
    </div>
  );
}
