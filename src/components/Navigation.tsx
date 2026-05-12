import { motion } from 'motion/react';
import { Home, Dumbbell, Utensils, BarChart2, MessageSquare, Menu, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  currentPage: string;
  setPage: (page: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function Sidebar({ currentPage, setPage, isOpen, setIsOpen }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Início', icon: Home },
    { id: 'workouts', label: 'Treinos', icon: Dumbbell },
    { id: 'nutrition', label: 'Dieta', icon: Utensils },
    { id: 'progress', label: 'Evolução', icon: BarChart2 },
    { id: 'coach', label: 'Coach IA', icon: MessageSquare },
    { id: 'plans', label: 'Planos PRO', icon: Zap },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden" 
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Content */}
      <aside className={cn(
        "fixed top-0 left-0 h-full w-64 bg-bg-dark border-r border-border-dark z-50 transition-transform duration-300 transform",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-brand rounded-lg flex items-center justify-center">
              <Dumbbell className="text-black w-6 h-6" />
            </div>
            <h1 className="text-xl font-display font-extrabold italic tracking-tighter">
              MEU SHAPE <span className="text-brand">IA</span>
            </h1>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setPage(item.id);
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                  currentPage === item.id 
                    ? "bg-brand/10 text-brand font-bold" 
                    : "text-neutral-400 hover:text-white hover:bg-neutral-900"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="pt-6 border-t border-border-dark">
            <p className="text-xs text-neutral-500 text-center">
              © 2026 Meu Shape IA
              <br />
              Versão 1.0.0
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

export function BottomNav({ currentPage, setPage }: { currentPage: string, setPage: (page: string) => void }) {
  const navItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'workouts', label: 'Treino', icon: Dumbbell },
    { id: 'nutrition', label: 'Dieta', icon: Utensils },
    { id: 'progress', label: 'Evolução', icon: BarChart2 },
    { id: 'coach', label: 'Coach', icon: MessageSquare },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-18 bg-card-dark/90 backdrop-blur-lg border-t border-border-dark z-40 lg:hidden flex items-center justify-around px-2">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setPage(item.id)}
          className={cn(
            "flex flex-col items-center gap-1 transition-all px-3 py-1 rounded-lg",
            currentPage === item.id ? "text-brand" : "text-neutral-500"
          )}
        >
          <item.icon className={cn("w-6 h-6", currentPage === item.id && "animate-pulse")} />
          <span className="text-[10px] font-medium">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
