import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft, Check, AlertCircle } from 'lucide-react';
import { UserProfile, Gender, Goal, TrainingLevel, ActivityLevel, TrainingLocation } from '../types';
import { calculateTMB, calculateGET, calculateTargetCalories, calculateMacros, calculateWaterGoal } from '../lib/calculations';

export function Onboarding({ onFinish }: { onFinish: (profile: UserProfile) => void }) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    gender: 'masculino',
    goal: 'ganhar_massa',
    trainingLevel: 'iniciante',
    activityLevel: 'moderado',
    trainingLocation: 'academia',
    trainingFrequency: 4,
    mealsPerDay: 4,
    restrictions: [],
    dislikedFoods: []
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const steps = [
    {
      title: "Como devemos te chamar?",
      content: (
        <input 
          type="text" 
          placeholder="Seu nome"
          className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 text-xl focus:border-brand outline-none transition-all"
          value={formData.name || ''}
          onChange={e => setFormData({ ...formData, name: e.target.value })}
        />
      )
    },
    {
      title: "Quais suas medidas básicas?",
      content: (
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm text-neutral-400">Idade</label>
            <input type="number" className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 text-xl outline-none focus:border-brand" 
              value={formData.age || ''} onChange={e => setFormData({ ...formData, age: Number(e.target.value) })} />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-neutral-400">Sexo</label>
            <select className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 text-xl outline-none focus:border-brand appearance-none"
              value={formData.gender} onChange={e => setFormData({ ...formData, gender: e.target.value as Gender })}>
              <option value="masculino">Masculino</option>
              <option value="feminino">Feminino</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-neutral-400">Altura (cm)</label>
            <input type="number" className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 text-xl outline-none focus:border-brand"
              value={formData.height || ''} onChange={e => setFormData({ ...formData, height: Number(e.target.value) })} />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-neutral-400">Peso Atual (kg)</label>
            <input type="number" className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 text-xl outline-none focus:border-brand"
              value={formData.weight || ''} onChange={e => setFormData({ ...formData, weight: Number(e.target.value) })} />
          </div>
        </div>
      )
    },
    {
      title: "Qual seu objetivo principal?",
      content: (
        <div className="grid grid-cols-1 gap-3">
          {[
            { id: 'emagrecer', label: 'Emagrecer', desc: 'Queimar gordura e perder peso' },
            { id: 'ganhar_massa', label: 'Ganhar Massa', desc: 'Hipertrofia e força muscular' },
            { id: 'definir', label: 'Definição', desc: 'Manter massa e baixar gordura' },
            { id: 'manter', label: 'Manter Peso', desc: 'Melhorar composição corporal' },
          ].map(opt => (
            <button
              key={opt.id}
              onClick={() => setFormData({ ...formData, goal: opt.id as Goal })}
              className={`text-left p-4 rounded-xl border transition-all ${formData.goal === opt.id ? 'bg-brand/10 border-brand' : 'bg-neutral-900 border-neutral-800'}`}
            >
              <h4 className="font-bold">{opt.label}</h4>
              <p className="text-sm text-neutral-400">{opt.desc}</p>
            </button>
          ))}
        </div>
      )
    },
    {
      title: "Como é seu nível de atividade?",
      content: (
        <div className="grid grid-cols-1 gap-3">
          {[
            { id: 'sedentario', label: 'Sedentário', desc: 'Pouco ou nenhum exercício' },
            { id: 'leve', label: 'Levemente Ativo', desc: 'Exercício leve 1-3 dias/semana' },
            { id: 'moderado', label: 'Moderadamente Ativo', desc: 'Exercício moderado 3-5 dias/semana' },
            { id: 'ativo', label: 'Muito Ativo', desc: 'Exercício intenso 6-7 dias/semana' },
          ].map(opt => (
            <button
              key={opt.id}
              onClick={() => setFormData({ ...formData, activityLevel: opt.id as ActivityLevel })}
              className={`text-left p-4 rounded-xl border transition-all ${formData.activityLevel === opt.id ? 'bg-brand/10 border-brand' : 'bg-neutral-900 border-neutral-800'}`}
            >
              <h4 className="font-bold">{opt.label}</h4>
              <p className="text-sm text-neutral-400">{opt.desc}</p>
            </button>
          ))}
        </div>
      )
    },
    {
      title: "Sobre seus treinos",
      content: (
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm text-neutral-400">Nível de Experiência</label>
            <div className="grid grid-cols-3 gap-2">
              {['iniciante', 'intermediario', 'avancado'].map(l => (
                <button key={l} onClick={() => setFormData({...formData, trainingLevel: l as TrainingLevel})}
                  className={`capitalize p-2 rounded-lg text-sm border font-medium ${formData.trainingLevel === l ? 'bg-brand text-black border-brand' : 'bg-neutral-900 border-neutral-800'}`}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-neutral-400">Local de Treino</label>
            <div className="grid grid-cols-2 gap-2">
              {['academia', 'casa', 'ar_livre', 'misto'].map(l => (
                <button key={l} onClick={() => setFormData({...formData, trainingLocation: l as TrainingLocation})}
                  className={`capitalize p-2 rounded-lg text-sm border font-medium ${formData.trainingLocation === l ? 'bg-brand text-black border-brand' : 'bg-neutral-900 border-neutral-800'}`}>
                  {l.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-neutral-400">Frequência (dias/semana)</label>
            <input type="range" min="1" max="7" step="1" className="w-full accent-brand" 
              value={formData.trainingFrequency} onChange={e => setFormData({...formData, trainingFrequency: Number(e.target.value)})} />
            <div className="text-center font-bold text-brand">{formData.trainingFrequency} dias</div>
          </div>
        </div>
      )
    }
  ];

  const handleComplete = () => {
    // Basic validation
    if (!formData.name || !formData.age || !formData.height || !formData.weight) {
      alert("Por favor, preencha todos os campos básicos.");
      return;
    }

    const tmb = calculateTMB(formData.weight!, formData.height!, formData.age!, formData.gender!);
    const get = calculateGET(tmb, formData.activityLevel!);
    const targetCalories = calculateTargetCalories(get, formData.goal!);
    const macros = calculateMacros(formData.weight!, targetCalories, formData.goal!);
    const waterGoal = calculateWaterGoal(formData.weight!);

    const fullProfile: UserProfile = {
      ...(formData as UserProfile),
      targetWeight: formData.targetWeight || formData.weight!,
      tmb,
      get,
      targetCalories,
      macros,
      waterGoal
    };

    onFinish(fullProfile);
  };

  const isLastStep = step === steps.length - 1;

  return (
    <div className="min-h-screen bg-bg-dark flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Progress Bar */}
        <div className="flex gap-2 mb-8">
          {steps.map((_, i) => (
            <div key={i} className={`h-1 flex-1 rounded-full transition-all ${i <= step ? 'bg-brand' : 'bg-neutral-800'}`} />
          ))}
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-display font-bold italic">{steps[step].title}</h2>
          
          <div className="py-4">
            {steps[step].content}
          </div>

          <div className="flex gap-3 pt-6">
            {step > 0 && (
              <button onClick={prevStep} className="btn-secondary flex-1">
                <ArrowLeft className="w-5 h-5" /> Voltar
              </button>
            )}
            {isLastStep ? (
              <button onClick={handleComplete} className="btn-primary flex-[2]">
                Gerar Meu Plano <Check className="w-5 h-5" />
              </button>
            ) : (
              <button onClick={nextStep} className="btn-primary flex-[2]">
                Próximo <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </motion.div>

        <div className="mt-12 p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl flex gap-3">
          <AlertCircle className="w-5 h-5 text-orange-500 shrink-0" />
          <p className="text-[10px] text-orange-200/60 uppercase font-black leading-tight">
            ESTE APP NÃO SUBSTITUI NUTRICIONISTA, MÉDICO OU EDUCADOR FÍSICO. AS INFORMAÇÕES SÃO ESTIMATIVAS.
          </p>
        </div>
      </div>
    </div>
  );
}
