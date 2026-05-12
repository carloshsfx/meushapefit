import { motion } from 'motion/react';
import { Dumbbell, Target, Zap, Waves, Flame, Clock, MessageSquare } from 'lucide-react';

export function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-brand/20 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full -z-10" />

        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
            <span className="text-xs font-bold text-brand uppercase tracking-widest leading-none">O Futuro do Fitness</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-extrabold italic tracking-tighter leading-none mb-6"
          >
            ORGANIZE SUA VIDA <br />
            <span className="text-brand">FITNESS COM IA</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-10"
          >
            Treino, dieta, calorias, macros, água, sono, peso, medidas e evolução em um só lugar. Deixe a tecnologia esculpir seus resultados.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button onClick={onStart} className="btn-primary w-full sm:w-auto px-10 py-5 text-lg">
              Começar agora <Zap className="w-5 h-5 fill-current" />
            </button>
            <button 
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary w-full sm:w-auto px-10 py-5 text-lg"
            >
              Ver funcionalidades
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6 bg-neutral-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl mb-4">FUNCIONALIDADES <span className="text-brand">PREMIUM</span></h2>
            <p className="text-neutral-400">Tudo o que você precisa para uma evolução consistente.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Dumbbell, title: "Gestão de Treinos", desc: "Crie fichas, registre cargas e acompanhe o volume de treino." },
              { icon: Flame, title: "Controle de Dieta", desc: "Bata seus macros e calorias com facilidade usando nosso banco de dados." },
              { icon: Target, title: "Evolução IA", desc: "Receba feedbacks inteligentes baseados no seu progresso real." },
              { icon: Waves, title: "Hidratação", desc: "Nunca mais esqueça de beber água com metas e lembretes." },
              { icon: Clock, title: "Sono e Recuperação", desc: "Acompanhe seu descanso para render o máximo em cada sessão." },
              { icon: MessageSquare, title: "Coach IA 24/7", desc: "Tire dúvidas sobre exercícios e dieta a qualquer momento." }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card group hover:border-brand/40"
              >
                <div className="w-12 h-12 bg-neutral-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand group-hover:text-black transition-all">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl mb-2">{feature.title}</h3>
                <p className="text-neutral-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Banner */}
      <section className="py-10 bg-brand/5 border-y border-brand/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs text-brand/60 uppercase tracking-widest font-bold">Aviso de Segurança</p>
          <p className="text-sm text-neutral-400 mt-2 italic">
            Este app não substitui nutricionista, médico ou educador físico. As informações são estimativas e devem ser usadas como apoio.
          </p>
        </div>
      </section>
    </div>
  );
}
