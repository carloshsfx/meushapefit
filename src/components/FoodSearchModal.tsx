import { useState } from 'react';
import { Search, X, Plus, ChevronRight } from 'lucide-react';
import { Food } from '../types';
import { BRAZILIAN_FOODS } from '../data/mockData';
import { motion, AnimatePresence } from 'motion/react';

interface FoodSearchModalProps {
  onSelect: (food: Food) => void;
  onClose: () => void;
}

export function FoodSearchModal({ onSelect, onClose }: FoodSearchModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [amount, setAmount] = useState(100);

  const filteredFoods = (BRAZILIAN_FOODS || []).filter(food => 
    food?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    if (selectedFood) {
      onSelect({ ...selectedFood, amount });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg bg-bg-dark border border-border-dark rounded-[2rem] flex flex-col max-h-[90vh] overflow-hidden"
      >
        <header className="p-6 border-b border-border-dark flex items-center justify-between">
          <h3 className="text-xl font-display italic">Adicionar <span className="text-brand">Alimento</span></h3>
          <button onClick={onClose} className="p-2 text-neutral-400 hover:text-white bg-neutral-900 rounded-xl"><X className="w-5 h-5" /></button>
        </header>

        <div className="p-6 space-y-6 overflow-y-auto">
          {!selectedFood ? (
            <>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-600" />
                <input 
                  autoFocus
                  placeholder="Buscar alimentos (ex: Arroz, Frango...)"
                  className="w-full bg-neutral-950 border border-border-dark rounded-2xl p-4 pl-12 text-sm outline-none focus:border-brand transition-all"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                {(filteredFoods || []).map(food => (
                  <button 
                    key={food?.id || Math.random()}
                    onClick={() => setSelectedFood(food)}
                    className="w-full text-left p-4 rounded-2xl bg-neutral-900/50 border border-border-dark hover:border-brand/40 transition-all flex items-center justify-between"
                  >
                    <div>
                      <p className="font-bold">{food?.name || 'Alimento'}</p>
                      <p className="text-[10px] text-neutral-500 uppercase font-black">
                        {food?.calories || 0} kcal • P: {food?.protein || 0}g • C: {food?.carbs || 0}g (p/ 100g)
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-neutral-700" />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
               <div className="p-6 bg-brand/5 border border-brand/20 rounded-3xl text-center">
                  <h4 className="text-2xl font-display italic mb-1">{selectedFood.name}</h4>
                  <p className="text-xs text-neutral-500">Ajuste a quantidade consumida abaixo.</p>
               </div>

               <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-neutral-500 uppercase font-black tracking-widest px-1">Quantidade ({selectedFood.unit})</label>
                    <input 
                      type="number"
                      value={amount}
                      onChange={e => setAmount(Number(e.target.value))}
                      className="w-full bg-neutral-950 border border-border-dark rounded-2xl p-4 text-2xl font-black text-center outline-none focus:border-brand"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-neutral-900 p-4 rounded-2xl text-center">
                       <p className="text-[10px] text-neutral-500 uppercase font-black mb-1">Calorias</p>
                       <p className="font-bold text-brand">{Math.round(selectedFood.calories * (amount/100))} kcal</p>
                    </div>
                    <div className="bg-neutral-900 p-4 rounded-2xl text-center">
                       <p className="text-[10px] text-neutral-500 uppercase font-black mb-1">Proteína</p>
                       <p className="font-bold text-red-500">{Math.round(selectedFood.protein * (amount/100))}g</p>
                    </div>
                    <div className="bg-neutral-900 p-4 rounded-2xl text-center">
                       <p className="text-[10px] text-neutral-500 uppercase font-black mb-1">Carbos</p>
                       <p className="font-bold text-blue-500">{Math.round(selectedFood.carbs * (amount/100))}g</p>
                    </div>
                  </div>
               </div>

               <div className="flex gap-3">
                  <button onClick={() => setSelectedFood(null)} className="btn-secondary flex-1 py-4">Voltar</button>
                  <button onClick={handleAdd} className="btn-primary flex-[2] py-4">Adicionar</button>
               </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
