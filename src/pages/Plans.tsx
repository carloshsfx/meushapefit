import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Zap, Crown, Star } from 'lucide-react';
import { Card } from '../components/UI';
import { cn } from '../lib/utils';

export function Plans() {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: 'Grátis',
      price: 'R$ 0',
      description: 'O essencial para começar.',
      icon: Star,
      features: [
        'Registro de treinos ilimitados',
        'Contador de calorias e macros',
        'Histórico de peso',
        'Lista de compras básica',
        'Coach IA (3 mensagens/dia)'
      ],
      buttonText: 'Plano Atual',
      highlight: false
    },
    {
      name: 'Pro',
      price: isAnnual ? 'R$ 19,90' : 'R$ 29,90',
      description: 'Para quem leva a sério.',
      icon: Zap,
      features: [
        'Tudo do Grátis',
        'Gráficos de evolução detalhados',
        'Coach IA Ilimitado',
        'Exportação de relatórios PDF',
        'Banco de fotos ilimitado',
        'Sem anúncios'
      ],
      buttonText: 'Assinar Agora',
      highlight: true
    },
    {
      name: 'Premium',
      price: isAnnual ? 'R$ 39,90' : 'R$ 49,90',
      description: 'Experiência máxima.',
      icon: Crown,
      features: [
        'Tudo do Pro',
        'Análise de fotos por IA',
        'Suporte prioritário',
        'Planilhas exclusivas',
        'Acesso antecipado a recursos'
      ],
      buttonText: 'Assinar Agora',
      highlight: false
    }
  ];

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h2 className="text-3xl md:text-5xl font-display font-black italic mb-4">ESCOLHA SEU <span className="text-brand">PLANO</span></h2>
        <p className="text-neutral-400 max-w-lg mx-auto">Invista na sua melhor versão hoje mesmo.</p>
        
        <div className="flex items-center justify-center gap-4 mt-8">
          <span className={cn("text-sm transition-all", !isAnnual ? "text-white font-bold" : "text-neutral-500")}>Mensal</span>
          <button 
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-14 h-7 bg-neutral-800 rounded-full p-1 relative transition-all"
          >
            <div className={cn("w-5 h-5 bg-brand rounded-full transition-all duration-300", isAnnual ? "translate-x-7" : "translate-x-0")} />
          </button>
          <div className="flex items-center gap-2">
            <span className={cn("text-sm transition-all", isAnnual ? "text-white font-bold" : "text-neutral-500")}>Anual</span>
            <span className="text-[10px] bg-brand/10 text-brand px-2 py-0.5 rounded-full font-black uppercase tracking-tighter">Economize 20%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, i) => (
          <Card 
            key={i} 
            className={cn(
              "relative overflow-hidden flex flex-col h-full",
              plan.highlight ? "border-brand border-2 bg-brand/[0.03]" : "border-border-dark"
            )}
          >
            {plan.highlight && (
              <div className="absolute top-0 right-0 bg-brand text-black text-[10px] font-black px-4 py-1 uppercase tracking-widest -rotate-0 rounded-bl-xl">
                Mais Popular
              </div>
            )}
            
            <div className="mb-8">
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center mb-6",
                plan.highlight ? "bg-brand text-black" : "bg-neutral-900 text-brand"
              )}>
                <plan.icon className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black italic uppercase leading-none mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black">{plan.price}</span>
                <span className="text-neutral-500 text-sm">{isAnnual ? '/ano' : '/mês'}</span>
              </div>
              <p className="text-sm text-neutral-400 mt-2">{plan.description}</p>
            </div>

            <div className="space-y-4 mb-8 flex-1">
              {plan.features.map((feature, j) => (
                <div key={j} className="flex gap-3 text-sm">
                  <Check className="w-4 h-4 text-brand shrink-0" />
                  <span className="text-neutral-300">{feature}</span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => plan.name !== 'Grátis' && alert('Assinatura em breve! No momento estamos em fase beta exclusiva.')}
              className={cn(
                "w-full py-4 rounded-xl font-black uppercase italic tracking-widest transition-all",
                plan.highlight 
                  ? "bg-brand text-black hover:scale-[1.02] shadow-[0_0_20px_rgba(163,255,0,0.2)]" 
                  : plan.name === 'Grátis' ? "bg-neutral-800 text-neutral-500" : "bg-neutral-900 border border-neutral-700 hover:border-brand"
              )}
            >
              {plan.buttonText}
            </button>
          </Card>
        ))}
      </div>

      <div className="text-center p-8 border border-dashed border-neutral-800 rounded-3xl">
        <p className="text-xs text-neutral-500 uppercase font-black tracking-widest">Segurança Total</p>
        <p className="text-sm text-neutral-400 mt-2">Pagamento processado via Stripe com criptografia de ponta a ponta.</p>
      </div>
    </div>
  );
}
