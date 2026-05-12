import { useState } from 'react';
import { Utensils, Plus, Filter, Salad, Coffee, Sun, Sunset, Moon, PlusCircle, Search, Trash2, Clock } from 'lucide-react';
import { Meal, Food, UserProfile, DailyLog } from '../types';
import { Card, ProgressBar } from '../components/UI';
import { cn } from '../lib/utils';
import { FoodSearchModal } from '../components/FoodSearchModal';

interface NutritionAreaProps {
  user: UserProfile;
  dailyLog: DailyLog;
  onAddFood: (mealId: string, food: Food) => void;
  onRemoveFood: (mealId: string, foodIndex: number) => void;
  onCreateMeal: (name: string, time: string) => void;
  onGoToCoach: () => void;
}

export function NutritionArea({ user, dailyLog, onAddFood, onRemoveFood, onCreateMeal, onGoToCoach }: NutritionAreaProps) {
  const [activeMeal, setActiveMeal] = useState<string | null>(null);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [selectedMealId, setSelectedMealId] = useState<string | null>(null);
  const [showCreateMeal, setShowCreateMeal] = useState(false);
  const [newMealName, setNewMealName] = useState('');
  const [newMealTime, setNewMealTime] = useState('12:00');

  const mealIcons = {
    'Café da Manhã': Coffee,
    'Almoço': Sun,
    'Lanche': Sunset,
    'Jantar': Moon,
    'Ceia': Moon
  };

  const getMealMacros = (meal: Meal) => {
    return meal.foods.reduce((acc, f) => ({
      calories: acc.calories + (f.calories * (f.amount/100)),
      protein: acc.protein + (f.protein * (f.amount/100)),
      carbs: acc.carbs + (f.carbs * (f.amount/100)),
      fats: acc.fats + (f.fats * (f.amount/100)),
    }), { calories: 0, protein: 0, carbs: 0, fats: 0 });
  };

  const totalConsumed = (dailyLog?.meals || []).reduce((acc, meal) => {
    const m = getMealMacros(meal);
    return {
      calories: acc.calories + m.calories,
      protein: acc.protein + m.protein,
      carbs: acc.carbs + m.carbs,
      fats: acc.fats + m.fats,
    };
  }, { calories: 0, protein: 0, carbs: 0, fats: 0 });

  const handleOpenSearch = (mealId: string) => {
    setSelectedMealId(mealId);
    setShowSearchModal(true);
  };

  const handleCreateMealLocal = () => {
    if (newMealName.trim()) {
      onCreateMeal(newMealName, newMealTime);
      setShowCreateMeal(false);
      setNewMealName('');
    }
  };

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-display italic">Sua <span className="text-brand">Dieta</span></h2>
          <p className="text-neutral-400">Nutrição é 70% do resultado. Foque no plano.</p>
        </div>
        <button 
          onClick={() => setShowCreateMeal(true)} 
          className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center border border-border-dark"
        >
          <Plus className="w-6 h-6 text-brand" />
        </button>
      </header>

      {/* Daily Summary */}
      <Card className="bg-gradient-to-br from-neutral-900 to-black">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center md:text-left">
            <p className="text-[10px] text-neutral-500 uppercase font-black mb-1">Calorias</p>
            <div className="text-2xl font-black text-white">{Math.round(totalConsumed.calories)} <span className="text-xs font-normal text-neutral-500">/ {user.targetCalories}</span></div>
            <div className="h-1 w-full bg-neutral-800 rounded-full mt-2 overflow-hidden">
              <div 
                className={cn("h-full rounded-full transition-all", totalConsumed.calories > user.targetCalories ? "bg-red-500" : "bg-brand")} 
                style={{ width: `${Math.min((totalConsumed.calories / user.targetCalories) * 100, 100)}%` }} 
              />
            </div>
          </div>
          <div>
            <p className="text-[10px] text-neutral-500 uppercase font-black mb-1">Proteínas</p>
            <div className="text-xl font-bold">{Math.round(totalConsumed.protein)}g / {user.macros.protein}g</div>
            <div className="h-1 w-full bg-neutral-800 rounded-full mt-2">
              <div className="h-full bg-red-500 rounded-full transition-all" style={{ width: `${Math.min((totalConsumed.protein / user.macros.protein) * 100, 100)}%` }} />
            </div>
          </div>
          <div>
            <p className="text-[10px] text-neutral-500 uppercase font-black mb-1">Carbos</p>
            <div className="text-xl font-bold">{Math.round(totalConsumed.carbs)}g / {user.macros.carbs}g</div>
            <div className="h-1 w-full bg-neutral-800 rounded-full mt-2">
              <div className="h-full bg-blue-500 rounded-full transition-all" style={{ width: `${Math.min((totalConsumed.carbs / user.macros.carbs) * 100, 100)}%` }} />
            </div>
          </div>
          <div>
            <p className="text-[10px] text-neutral-500 uppercase font-black mb-1">Gorduras</p>
            <div className="text-xl font-bold">{Math.round(totalConsumed.fats)}g / {user.macros.fats}g</div>
            <div className="h-1 w-full bg-neutral-800 rounded-full mt-2">
              <div className="h-full bg-yellow-500 rounded-full transition-all" style={{ width: `${Math.min((totalConsumed.fats / user.macros.fats) * 100, 100)}%` }} />
            </div>
          </div>
        </div>
      </Card>

      {/* Meals List */}
      <div className="space-y-4">
        {(dailyLog?.meals || []).map((meal) => {
          const Icon = (mealIcons as any)[meal?.name || ''] || NutritentsIcon;
          const macros = getMealMacros(meal);
          
          return (
            <Card key={meal?.id || Math.random()} className="p-0 overflow-hidden">
              <button 
                onClick={() => meal?.id && setActiveMeal(activeMeal === meal.id ? null : meal.id)}
                className="w-full text-left p-5 flex items-center justify-between hover:bg-neutral-800/40 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-neutral-900 border border-neutral-800 rounded-2xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-neutral-400" />
                  </div>
                  <div>
                    <h4 className="font-bold">{meal?.name || 'Refeição'}</h4>
                    <p className="text-xs text-neutral-500">{meal?.time || '--:--'} • {Math.round(macros.calories)} kcal</p>
                  </div>
                </div>
                <PlusCircle className={cn("w-6 h-6 text-neutral-700 transition-transform", activeMeal === meal?.id && "rotate-45 text-brand")} />
              </button>

              {activeMeal === meal?.id && (
                <div className="p-5 pt-0 border-t border-border-dark bg-neutral-900/30">
                  <div className="space-y-3 pt-4">
                    {meal?.foods && meal.foods.length > 0 ? (
                      meal.foods.map((food, idx) => (
                        <div key={idx} className="flex items-center justify-between group">
                          <div className="flex-1">
                            <h5 className="text-sm font-medium">{food.name}</h5>
                            <p className="text-[10px] text-neutral-500">{food.amount}{food.unit} • {Math.round(food.protein * (food.amount/100))}g P, {Math.round(food.carbs * (food.amount/100))}g C</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-bold">{Math.round(food.calories * (food.amount/100))} <span className="text-[8px] text-neutral-500 uppercase">kcal</span></span>
                            <button 
                              onClick={() => onRemoveFood(meal.id, idx)}
                              className="text-neutral-700 hover:text-red-500 p-1 md:opacity-0 group-hover:opacity-100 transition-all"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-neutral-600 italic text-center py-4">Nenhum alimento registrado.</p>
                    )}
                    
                    <button 
                      onClick={() => handleOpenSearch(meal.id)}
                      className="w-full mt-4 py-3 border-2 border-dashed border-neutral-800 rounded-xl text-xs font-bold text-neutral-500 hover:border-brand/40 hover:text-brand transition-all flex items-center justify-center gap-2"
                    >
                       <Plus className="w-4 h-4" /> Adicionar Alimento
                    </button>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      <div className="p-6 bg-brand/5 border border-brand/20 rounded-2xl text-center">
        <h4 className="font-bold text-sm text-brand mb-1">Quer uma sugestão de dieta?</h4>
        <p className="text-xs text-neutral-400 mb-4">O Coach IA pode montar um plano alimentar baseado nas suas preferências e restrições.</p>
        <button onClick={onGoToCoach} className="bg-brand text-black font-bold px-6 py-2 rounded-lg text-xs">Falar com Coach</button>
      </div>

      {showSearchModal && selectedMealId && (
        <FoodSearchModal 
          onSelect={(food) => onAddFood(selectedMealId, food)}
          onClose={() => { setShowSearchModal(false); setSelectedMealId(null); }}
        />
      )}

      {showCreateMeal && (
        <div className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-sm space-y-6">
            <h3 className="text-xl font-display italic">Nova <span className="text-brand">Refeição</span></h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] text-neutral-500 uppercase font-black">Nome da Refeição</span>
                <input 
                  value={newMealName}
                  onChange={e => setNewMealName(e.target.value)}
                  placeholder="Ex: Pré-Treino"
                  className="w-full bg-neutral-900 border border-border-dark rounded-xl p-3 text-sm outline-none focus:border-brand"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-neutral-500 uppercase font-black flex items-center gap-1"><Clock className="w-3 h-3"/> Horário</span>
                <input 
                  type="time"
                  value={newMealTime}
                  onChange={e => setNewMealTime(e.target.value)}
                  className="w-full bg-neutral-900 border border-border-dark rounded-xl p-3 text-sm outline-none focus:border-brand"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowCreateMeal(false)} className="btn-secondary flex-1">Cancelar</button>
              <button onClick={handleCreateMealLocal} className="btn-primary flex-1">Criar</button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

function NutritentsIcon(props: any) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    >
      <path d="M12 21.64c4.56 0 8.25-3.69 8.25-8.25 0-4.56-3.69-8.25-8.25-8.25S3.75 8.83 3.75 13.39c0 4.56 3.69 8.25 8.25 8.25Z" />
      <path d="M12 17.5c2.27 0 4.11-1.84 4.11-4.11" />
      <path d="m14 11.5-2 2-2-2" />
    </svg>
  );
}
