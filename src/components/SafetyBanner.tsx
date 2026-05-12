import { AlertTriangle, X } from 'lucide-react';
import { useState } from 'react';

export function SafetyBanner() {
  const [show, setShow] = useState(true);

  if (!show) return null;

  return (
    <div className="bg-orange-500/10 border-y border-orange-500/20 p-4">
      <div className="max-w-7xl mx-auto flex items-start gap-4">
        <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center shrink-0">
          <AlertTriangle className="w-5 h-5 text-orange-500" />
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-bold text-orange-500 uppercase italic">Aviso de Segurança e Saúde</h4>
          <p className="text-xs text-neutral-400 leading-relaxed mt-1">
            Antes de iniciar qualquer dieta ou programa de exercícios, consulte um médico ou profissional de saúde qualificado. 
            Interrompa imediatamente os exercícios em caso de dor aguda, tontura, falta de ar extrema ou mal-estar. 
            Este app é uma ferramenta de auxílio e não substitui a orientação profissional personalizada. 
            O uso de substâncias sem acompanhamento médico pode ser fatal.
          </p>
        </div>
        <button onClick={() => setShow(false)} className="p-1 text-neutral-600 hover:text-white">
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
