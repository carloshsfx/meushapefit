import { useState } from 'react';
import { UserProfile, DailyLog } from '../types';
import { Card } from '../components/UI';
import { CheckCircle2, Moon, Droplets, Dumbbell, Utensils, Smile, Frown, Meh, X } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export function DailyCheckIn({ onComplete, onClose }: { onComplete: (stats: any) => void, onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    trained: false,
    waterMet: false,
    proteinMet: false,
    mood: 3,
    energy: 3,
    sleep: 7
  });

  const steps = [
    {
      title: "Como foi seu dia?",
      content: (
        <div className="space-y-4">
          <button 
            onClick={() => setData({...data, trained: !data.trained})}
            className={cn("w-full p-4 rounded-2xl border flex items-center justify-between transition-all", data.trained ? "bg-brand/10 border-brand" : "bg-neutral-800 border-border-dark")}
          >
            <div className="flex items-center gap-3">
              <Dumbbell className={cn("w-6 h-6", data.trained ? "text-brand" : "text-neutral-500")} />
              <span className="font-bold">Treinei hoje</span>
            </div>
            {data.trained && <CheckCircle2 className="w-5 h-5 text-brand" />}
          </button>

          <button 
            onClick={() => setData({...data, waterMet: !data.waterMet})}
            className={cn("w-full p-4 rounded-2xl border flex items-center justify-between transition-all", data.waterMet ? "bg-blue-500/10 border-blue-500" : "bg-neutral-800 border-border-dark")}
          >
            <div className="flex items-center gap-3">
              <Droplets className={cn("w-6 h-6", data.waterMet ? "text-blue-500" : "text-neutral-500")} />
              <span className="font-bold">Bati a meta de água</span>
            </div>
            {data.waterMet && <CheckCircle2 className="w-5 h-5 text-blue-500" />}
          </button>

          <button 
            onClick={() => setData({...data, proteinMet: !data.proteinMet})}
            className={cn("w-full p-4 rounded-2xl border flex items-center justify-between transition-all", data.proteinMet ? "bg-red-500/10 border-red-500" : "bg-neutral-800 border-border-dark")}
          >
            <div className="flex items-center gap-3">
              <Utensils className={cn("w-6 h-6", data.proteinMet ? "text-red-500" : "text-neutral-500")} />
              <span className="font-bold">Bati a meta de proteína</span>
            </div>
            {data.proteinMet && <CheckCircle2 className="w-5 h-5 text-red-500" />}
          </button>
        </div>
      )
    },
    {
      title: "Como está seu humor e energia?",
      content: (
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm text-neutral-400">Humor</label>
            <div className="flex justify-between items-center bg-neutral-900 p-4 rounded-2xl border border-border-dark">
              <button onClick={() => setData({...data, mood: 1})} className={cn("p-2 rounded-lg", data.mood === 1 ? "bg-red-500/20 text-red-500" : "text-neutral-600")}><Frown className="w-8 h-8" /></button>
              <button onClick={() => setData({...data, mood: 3})} className={cn("p-2 rounded-lg", data.mood === 3 ? "bg-yellow-500/20 text-yellow-500" : "text-neutral-600")}><Meh className="w-8 h-8" /></button>
              <button onClick={() => setData({...data, mood: 5})} className={cn("p-2 rounded-lg", data.mood === 5 ? "bg-brand/20 text-brand" : "text-neutral-600")}><Smile className="w-8 h-8" /></button>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-neutral-400">Energia (1-5)</label>
            <input type="range" min="1" max="5" step="1" className="w-full h-2 bg-neutral-800 accent-brand rounded-lg appearance-none cursor-pointer"
              value={data.energy} onChange={e => setData({...data, energy: Number(e.target.value)})} />
            <div className="flex justify-between text-xs text-neutral-500 font-bold px-1">
              <span>CANSADO</span>
              <span className="text-brand">DISPOSTO</span>
            </div>
          </div>
        </div>
      )
    }
  ];

  const handleFinish = () => {
    onComplete(data);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-6 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md bg-card-dark border border-border-dark rounded-3xl p-6 overflow-hidden relative"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-neutral-500 hover:text-white transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-brand text-black rounded-2xl flex items-center justify-center animate-bounce">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-xl font-display italic">Check-in Diário</h3>
            <p className="text-xs text-neutral-500">Registre sua vitória de hoje.</p>
          </div>
        </div>

        <div className="mb-8">
          <h4 className="text-lg font-bold mb-4">{steps[step].title}</h4>
          {steps[step].content}
        </div>

        <div className="flex gap-3">
          {step > 0 ? (
            <button onClick={() => setStep(0)} className="btn-secondary flex-1 py-4">Voltar</button>
          ) : (
            <button onClick={() => setStep(1)} className="btn-primary flex-1 py-4">Próximo</button>
          )}
          {step === 1 && (
            <button onClick={handleFinish} className="btn-primary flex-[2] py-4">Finalizar Dia</button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
