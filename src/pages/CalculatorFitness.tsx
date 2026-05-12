import { useState } from 'react';
import { Calculator, Target, Zap, Waves, Activity, AlertTriangle } from 'lucide-react';
import { Card } from '../components/UI';
import { calculateTMB, calculateGET, calculateTargetCalories, calculateMacros, calculateWaterGoal } from '../lib/calculations';
import { Gender, ActivityLevel, Goal } from '../types';

export function CalculatorFitness() {
  const [params, setParams] = useState({
    weight: 80,
    height: 175,
    age: 25,
    gender: 'masculino' as Gender,
    activityLevel: 'moderado' as ActivityLevel,
    goal: 'ganhar_massa' as Goal
  });

  const tmb = calculateTMB(params.weight, params.height, params.age, params.gender);
  const get = calculateGET(tmb, params.activityLevel);
  const targetCalories = calculateTargetCalories(get, params.goal);
  const macros = calculateMacros(params.weight, targetCalories, params.goal);
  const water = calculateWaterGoal(params.weight);

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      <header>
        <h2 className="text-3xl font-display italic">Calculadora <span className="text-brand">Fitness</span></h2>
        <p className="text-neutral-400">Descubra seus números e ajuste sua estratégia.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Seus Dados">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs text-neutral-500 uppercase font-black">Peso (kg)</label>
                <input type="number" value={params.weight} onChange={e => setParams({...params, weight: Number(e.target.value)})} 
                  className="w-full bg-neutral-900 border border-border-dark rounded-xl p-3 outline-none focus:border-brand" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-neutral-500 uppercase font-black">Altura (cm)</label>
                <input type="number" value={params.height} onChange={e => setParams({...params, height: Number(e.target.value)})} 
                  className="w-full bg-neutral-900 border border-border-dark rounded-xl p-3 outline-none focus:border-brand" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-neutral-500 uppercase font-black">Idade</label>
                <input type="number" value={params.age} onChange={e => setParams({...params, age: Number(e.target.value)})} 
                  className="w-full bg-neutral-900 border border-border-dark rounded-xl p-3 outline-none focus:border-brand" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-neutral-500 uppercase font-black">Sexo</label>
                <select value={params.gender} onChange={e => setParams({...params, gender: e.target.value as Gender})}
                  className="w-full bg-neutral-900 border border-border-dark rounded-xl p-3 outline-none focus:border-brand">
                  <option value="masculino">Masculino</option>
                  <option value="feminino">Feminino</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-neutral-500 uppercase font-black">Nível de Atividade</label>
              <select value={params.activityLevel} onChange={e => setParams({...params, activityLevel: e.target.value as ActivityLevel})}
                className="w-full bg-neutral-900 border border-border-dark rounded-xl p-3 outline-none focus:border-brand">
                <option value="sedentario">Sedentário (Pouco exercício)</option>
                <option value="leve">Leve (1-3 dias/semana)</option>
                <option value="moderado">Moderado (3-5 dias/semana)</option>
                <option value="ativo">Ativo (6-7 dias/semana)</option>
                <option value="muito_ativo">Muito Ativo (Atleta/Trabalho pesado)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-neutral-500 uppercase font-black">Objetivo</label>
              <select value={params.goal} onChange={e => setParams({...params, goal: e.target.value as Goal})}
                className="w-full bg-neutral-900 border border-border-dark rounded-xl p-3 outline-none focus:border-brand">
                <option value="emagrecer">Emagrecer (Queimar Gordura)</option>
                <option value="ganhar_massa">Ganhar Massa (Hipertrofia)</option>
                <option value="definir">Definir (Manter Massa)</option>
                <option value="manter">Manter Peso</option>
              </select>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="bg-brand text-black">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-black uppercase tracking-tighter">Meta Sugerida</p>
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <div className="text-5xl font-black italic">{targetCalories} <span className="text-sm font-bold uppercase not-italic">kcal</span></div>
            <p className="text-xs font-bold mt-2 opacity-70">Para atingir seu objetivo de {params.goal.replace('_', ' ')}.</p>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card className="flex flex-col items-center justify-center text-center py-4">
              <Activity className="w-5 h-5 text-neutral-500 mb-1" />
              <div className="text-xl font-bold">{Math.round(tmb)}</div>
              <p className="text-[10px] text-neutral-500 uppercase font-bold">TMB (Basal)</p>
            </Card>
            <Card className="flex flex-col items-center justify-center text-center py-4">
              <Target className="w-5 h-5 text-neutral-500 mb-1" />
              <div className="text-xl font-bold">{Math.round(get)}</div>
              <p className="text-[10px] text-neutral-500 uppercase font-bold">Gasto Total (GET)</p>
            </Card>
            <Card className="flex flex-col items-center justify-center text-center py-4 col-span-2">
               <Waves className="w-5 h-5 text-blue-400 mb-1" />
              <div className="text-xl font-bold">{water} ml</div>
              <p className="text-[10px] text-neutral-500 uppercase font-bold">Hidratação Sugerida</p>
            </Card>
          </div>

          <Card title="Divisão de Macros">
            <div className="space-y-3 mt-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Proteínas</span>
                <span className="font-bold text-red-500">{macros.protein}g</span>
              </div>
              <div className="w-full h-1.5 bg-neutral-800 rounded-full">
                <div className="h-full bg-red-500 rounded-full" style={{ width: '30%' }} />
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Carboidratos</span>
                <span className="font-bold text-blue-500">{macros.carbs}g</span>
              </div>
              <div className="w-full h-1.5 bg-neutral-800 rounded-full">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: '50%' }} />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Gorduras</span>
                <span className="font-bold text-yellow-500">{macros.fats}g</span>
              </div>
              <div className="w-full h-1.5 bg-neutral-800 rounded-full">
                <div className="h-full bg-yellow-500 rounded-full" style={{ width: '20%' }} />
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex gap-3">
        <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0" />
        <p className="text-[10px] text-yellow-200/60 uppercase font-black leading-tight italic">
          Esses cálculos são estimativas baseadas em fórmulas matemáticas e podem variar conforme metabolismo, rotina, treino, sono e saúde.
        </p>
      </div>
    </div>
  );
}
