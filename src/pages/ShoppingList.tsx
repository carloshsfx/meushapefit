import { useState, useEffect } from 'react';
import { ShoppingCart, Check, Plus, Trash2, Copy, Download, Apple, Beef, Salad, Package, Wheat, X } from 'lucide-react';
import { Card } from '../components/UI';
import { cn } from '../lib/utils';
import { ReportService } from '../services/reportService';

interface ShoppingItem {
  id: string;
  name: string;
  category: string;
  amount: string;
  bought: boolean;
}

export function ShoppingList() {
  const [items, setItems] = useState<ShoppingItem[]>(() => {
    try {
      const saved = localStorage.getItem('shopping_list');
      if (!saved) return [
        { id: '1', name: 'Peito de Frango', category: 'Proteínas', amount: '2kg', bought: false },
        { id: '2', name: 'Arroz Integral', category: 'Carboidratos', amount: '1kg', bought: true },
        { id: '3', name: 'Ovos', category: 'Proteínas', amount: '30 un', bought: false },
        { id: '4', name: 'Banana Prata', category: 'Frutas', amount: '2 dúzias', bought: false },
        { id: '5', name: 'Aveia em Flocos', category: 'Carboidratos', amount: '500g', bought: false },
        { id: '6', name: 'Brócolis', category: 'Verduras', amount: '2 un', bought: true },
      ];
      return JSON.parse(saved);
    } catch (e) {
      console.error('Error parsing shopping_list from localStorage', e);
      return [];
    }
  });

  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState<Partial<ShoppingItem>>({
    name: '',
    category: 'Geral',
    amount: ''
  });

  useEffect(() => {
    try {
      localStorage.setItem('shopping_list', JSON.stringify(items || []));
    } catch (e) {
      console.error('Error saving to localStorage', e);
    }
  }, [items]);

  const toggleItem = (id: string) => {
    setItems(prev => (prev || []).map(item => item.id === id ? { ...item, bought: !item.bought } : item));
  };

  const deleteItem = (id: string) => {
    setItems(prev => (prev || []).filter(item => item.id !== id));
  };

  const handleAddItem = () => {
    if (newItem.name?.trim()) {
      const item: ShoppingItem = {
        id: Math.random().toString(36).substr(2, 9),
        name: newItem.name,
        category: newItem.category || 'Geral',
        amount: newItem.amount || '1 un',
        bought: false
      };
      setItems(prev => [...(prev || []), item]);
      setShowAdd(false);
      setNewItem({ name: '', category: 'Geral', amount: '' });
    }
  };

  const handleCopyWhatsApp = () => {
    const text = "*Minha Lista de Compras (Meu Shape IA)*\n\n" + 
      (items || []).filter(i => i && !i.bought).map(i => `- ${i.name} (${i.amount})`).join('\n');
    
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleDownloadPDF = () => {
    ReportService.generateShoppingListReport(items);
  };

  const categories = {
    'Proteínas': Beef,
    'Carboidratos': Wheat,
    'Frutas': Apple,
    'Verduras': Salad,
    'Geral': Package
  };

  const safeItems = items || [];

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-display italic">Lista de <span className="text-brand">Compras</span></h2>
          <p className="text-neutral-400">Organize sua feira e não saia da dieta.</p>
        </div>
        <div className="flex gap-2">
           <button onClick={handleCopyWhatsApp} className="w-10 h-10 bg-neutral-900 border border-neutral-800 rounded-full flex items-center justify-center text-neutral-400 hover:text-brand transition-all">
            <Copy className="w-4 h-4" />
          </button>
          <button onClick={handleDownloadPDF} className="w-10 h-10 bg-neutral-900 border border-neutral-800 rounded-full flex items-center justify-center text-neutral-400 hover:text-brand transition-all">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </header>

      <Card className="bg-brand/5 border-brand/20">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-brand text-black rounded-2xl flex items-center justify-center">
            <ShoppingCart className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold italic">Itens Pendentes: {safeItems.filter(i => i && !i.bought).length}</h4>
            <p className="text-xs text-neutral-400">Total de {safeItems.length} itens no carrinho.</p>
          </div>
        </div>
      </Card>

      <div className="space-y-6">
        {Object.keys(categories).map(cat => {
          const catItems = safeItems.filter(i => i && i.category === cat);
          if (catItems.length === 0) return null;
          const Icon = (categories as any)[cat];

          return (
            <div key={cat} className="space-y-3">
              <div className="flex items-center gap-2 px-2 text-brand">
                <Icon className="w-4 h-4" />
                <h3 className="text-xs font-black uppercase tracking-widest italic">{cat}</h3>
              </div>
              <div className="space-y-2">
                {catItems.map(item => (
                  <div
                    key={item.id}
                    className={cn(
                      "w-full flex items-center justify-between p-4 rounded-2xl border transition-all text-left",
                      item.bought ? "bg-neutral-900/40 border-neutral-800/50 opacity-50" : "bg-neutral-900 border-neutral-800"
                    )}
                  >
                    <button onClick={() => toggleItem(item.id)} className="flex-1 flex items-center gap-3 text-left">
                      <div className={cn(
                        "w-5 h-5 rounded border-2 flex items-center justify-center transition-all",
                        item.bought ? "bg-brand border-brand" : "border-neutral-700"
                      )}>
                        {item.bought && <Check className="w-3 h-3 text-black font-black" />}
                      </div>
                      <div>
                        <p className={cn("text-sm font-bold", item.bought && "line-through")}>{item.name}</p>
                        <p className="text-[10px] text-neutral-500 font-bold uppercase">{item.amount}</p>
                      </div>
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); deleteItem(item.id); }}
                      className="p-2 text-neutral-700 hover:text-red-500 transition-all ml-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <button onClick={() => setShowAdd(true)} className="btn-primary w-full py-4 rounded-2xl">
        <Plus className="w-5 h-5" /> Adicionar Item
      </button>

      {showAdd && (
        <div className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-sm space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-display italic">Novo <span className="text-brand">Item</span></h3>
              <button onClick={() => setShowAdd(false)}><X className="w-5 h-5"/></button>
            </div>
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] text-neutral-500 uppercase font-black px-1">Nome do Item</span>
                <input 
                  autoFocus
                  value={newItem.name}
                  onChange={e => setNewItem({...newItem, name: e.target.value})}
                  placeholder="Ex: Whey Protein"
                  className="w-full bg-neutral-900 border border-border-dark rounded-xl p-3 font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-neutral-500 uppercase font-black px-1">Quantidade</span>
                  <input 
                    value={newItem.amount}
                    onChange={e => setNewItem({...newItem, amount: e.target.value})}
                    placeholder="Ex: 1 un"
                    className="w-full bg-neutral-900 border border-border-dark rounded-xl p-3 font-bold"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-neutral-500 uppercase font-black px-1">Categoria</span>
                  <select 
                    value={newItem.category}
                    onChange={e => setNewItem({...newItem, category: e.target.value})}
                    className="w-full bg-neutral-900 border border-border-dark rounded-xl p-3 font-bold appearance-none"
                  >
                    {Object.keys(categories).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <button onClick={handleAddItem} className="btn-primary w-full py-4">Salvar na Lista</button>
          </Card>
        </div>
      )}
    </div>
  );
}
