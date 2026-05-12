import { useState } from 'react';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, Cell, AreaChart, Area } from 'recharts';
import { Camera, TrendingUp, Scissors, Ruler, ChevronRight, Share2, Download, Plus, X } from 'lucide-react';
import { Card } from '../components/UI';
import { UserProfile } from '../types';
import { cn } from '../lib/utils';
import { ReportService } from '../services/reportService';

interface Measurement {
  date: string;
  weight: number;
  waist: number;
  chest: number;
  arms: number;
  legs: number;
}

interface Photo {
  date: string;
  weight: number;
  url: string;
  note?: string;
}

interface ProgressEvolutionProps {
  user: UserProfile;
  measurements: Measurement[];
  photos: Photo[];
  onAddMeasurement: (m: Measurement) => void;
  onAddPhoto: (p: Photo) => void;
}

export function ProgressEvolution({ user, measurements, photos, onAddMeasurement, onAddPhoto }: ProgressEvolutionProps) {
  const [showAddMeasurement, setShowAddMeasurement] = useState(false);
  const [newMeasurement, setNewMeasurement] = useState<Partial<Measurement>>({
    date: new Date().toISOString().split('T')[0],
    weight: user?.weight || 80,
    waist: 80,
    chest: 100,
    arms: 35,
    legs: 55
  });

  const weightData = (measurements || []).map(m => ({
    name: m?.date ? new Date(m.date).toLocaleDateString('pt-BR', { month: 'short' }) : '---',
    weight: m?.weight || 0
  }));

  const constanceData = [
    { day: 'Dom', score: 40 },
    { day: 'Seg', score: 100 },
    { day: 'Ter', score: 85 },
    { day: 'Qua', score: 100 },
    { day: 'Qui', score: 95 },
    { day: 'Sex', score: 100 },
    { day: 'Sab', score: 70 },
  ];

  const handleAddMeasurementLocal = () => {
    if (newMeasurement.weight && newMeasurement.date) {
      onAddMeasurement(newMeasurement as Measurement);
      setShowAddMeasurement(false);
    }
  };

  const handleShare = () => {
    const firstWeight = measurements?.[0]?.weight || 0;
    const lastWeight = measurements?.[measurements.length - 1]?.weight || 0;
    const text = `Minha evolução no Meu Shape IA: Saí de ${firstWeight}kg para ${lastWeight}kg! 🚀`;
    if (navigator.share) {
      navigator.share({ title: 'Meu Shape IA', text, url: window.location.href });
    } else {
      alert('Copiado para a área de transferência: ' + text);
    }
  };

  const currentWeight = measurements?.[measurements.length - 1]?.weight || user?.weight || 80;
  const startWeight = measurements?.[0]?.weight || user?.weight || 80;
  const totalLoss = (startWeight - currentWeight).toFixed(1);

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-display italic">Sua <span className="text-brand">Evolução</span></h2>
          <p className="text-neutral-400">Os números não mentem. O espelho confirma.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleShare} className="w-10 h-10 bg-neutral-900 border border-neutral-800 rounded-full flex items-center justify-center text-neutral-400">
            <Share2 className="w-5 h-5" />
          </button>
          <button onClick={() => ReportService.generateEvolutionReport(user, measurements)} className="w-10 h-10 bg-neutral-900 border border-neutral-800 rounded-full flex items-center justify-center text-neutral-400 hover:text-brand transition-all">
            <Download className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Score and Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Evolução Total', value: `${totalLoss}kg`, icon: TrendingUp, color: 'text-brand' },
          { label: 'Meta Restante', value: `${(currentWeight - (user?.targetWeight || 70)).toFixed(1)}kg`, icon: Scissors, color: 'text-orange-500' },
          { label: 'Treinos Mês', value: '18', icon: TrendingUp, color: 'text-brand' },
          { label: 'Score Geral', value: '9.2', icon: Ruler, color: 'text-blue-500' },
        ].map((stat, i) => (
          <Card key={i} className="flex flex-col items-center justify-center text-center py-6">
            <div className={`w-8 h-8 rounded-lg bg-neutral-900 flex items-center justify-center mb-2 ${stat.color}`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <h5 className="text-2xl font-black italic">{stat.value}</h5>
            <p className="text-[10px] text-neutral-500 uppercase font-extrabold tracking-wider">{stat.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weight Chart */}
        <Card title="Peso ao longo do tempo" subtitle="Histórico registrado">
          <div className="h-64 w-full mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weightData}>
                <defs>
                  <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a3ff00" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#a3ff00" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} dy={10} />
                <Tooltip 
                   contentStyle={{ backgroundColor: '#161616', border: '1px solid #262626', borderRadius: '12px' }}
                   itemStyle={{ color: '#a3ff00' }}
                />
                <Area type="monotone" dataKey="weight" stroke="#a3ff00" strokeWidth={3} fillOpacity={1} fill="url(#colorWeight)" dot={{ fill: '#a3ff00', r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Constance Bar Chart */}
        <Card title="Frequência Semanal" subtitle="Aderência ao plano">
          <div className="h-64 w-full mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={constanceData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} dy={10} />
                <Tooltip 
                   cursor={{fill: '#262626', radius: 8}}
                   contentStyle={{ backgroundColor: '#161616', border: '1px solid #262626', borderRadius: '12px' }}
                   labelStyle={{ color: '#888' }}
                />
                <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                  {(constanceData || []).map((entry, index) => (
                    <Cell key={index} fill={entry.score > 80 ? '#a3ff00' : entry.score > 50 ? '#82cc00' : '#444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Evolution Photos */}
      <Card title="Fotos de Evolução" subtitle="Comparativo Visual">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {(photos || []).map((photo, i) => (
            <div key={i} className={cn(
              "relative aspect-[3/4] rounded-2xl overflow-hidden group",
              i === (photos?.length || 0) - 1 && "border-2 border-brand/40"
            )}>
              <img 
                src={photo.url} 
                className={cn("w-full h-full object-cover", i === 0 && "grayscale opacity-60")} 
                alt={`Photo ${i}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">
                  {new Date(photo.date).toLocaleDateString('pt-BR')}
                </p>
                <p className="text-sm font-bold text-white">{photo.weight} kg</p>
              </div>
            </div>
          ))}
          
          <label className="aspect-[3/4] rounded-2xl border-2 border-dashed border-neutral-800 flex flex-col items-center justify-center text-neutral-600 hover:border-brand/40 hover:text-brand transition-all cursor-pointer">
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    onAddPhoto({
                      date: new Date().toISOString(),
                      weight: currentWeight,
                      url: reader.result as string
                    });
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
            <Camera className="w-8 h-8 mb-2" />
            <span className="text-[10px] uppercase font-black">Adicionar Foto</span>
          </label>
        </div>
        <button onClick={() => {
          const first = measurements[0];
          const last = measurements[measurements.length - 1];
          if (!first || !last || measurements.length < 2) {
            alert('Adicione pelo menos dois registros de medidas para comparar.');
            return;
          }
          const weightDiff = (last.weight - first.weight).toFixed(1);
          const waistDiff = (last.waist - first.waist).toFixed(1);
          alert(`Sua evolução:\nPeso: ${weightDiff}kg\nCintura: ${waistDiff}cm\n\nContinue firme!`);
        }} className="btn-secondary w-full mt-4">
          Comparar no Tempo <ChevronRight className="w-4 h-4 text-brand" />
        </button>
      </Card>
      
      {/* Measurements List */}
      <Card title="Medidas Corporais">
        <div className="divide-y divide-border-dark mt-4">
          {[
            { label: 'Cintura', value: measurements?.[measurements.length-1]?.waist || 0, unit: 'cm', change: (measurements?.[measurements.length-1]?.waist || 0) - (measurements?.[0]?.waist || 0) },
            { label: 'Braço', value: measurements?.[measurements.length-1]?.arms || 0, unit: 'cm', change: (measurements?.[measurements.length-1]?.arms || 0) - (measurements?.[0]?.arms || 0) },
            { label: 'Peitoral', value: measurements?.[measurements.length-1]?.chest || 0, unit: 'cm', change: (measurements?.[measurements.length-1]?.chest || 0) - (measurements?.[0]?.chest || 0) },
            { label: 'Coxas', value: measurements?.[measurements.length-1]?.legs || 0, unit: 'cm', change: (measurements?.[measurements.length-1]?.legs || 0) - (measurements?.[0]?.legs || 0) },
          ].map((m, i) => (
            <div key={i} className="flex items-center justify-between py-4">
              <span className="text-sm font-medium text-neutral-400">{m.label}</span>
              <div className="flex items-center gap-4">
                <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${m.change < 0 ? 'bg-green-500/10 text-green-500' : m.change > 0 ? 'bg-blue-500/10 text-blue-500' : 'bg-neutral-800 text-neutral-500'}`}>
                  {m.change > 0 ? '+' : ''}{m.change}
                </span>
                <span className="text-sm font-bold italic">{m.value} <span className="text-xs text-neutral-500 font-normal">{m.unit}</span></span>
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => setShowAddMeasurement(true)} className="btn-secondary w-full mt-4">Registrar Novas Medidas</button>
      </Card>

      {showAddMeasurement && (
        <div className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-sm space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-display italic">Novas <span className="text-brand">Medidas</span></h3>
              <button onClick={() => setShowAddMeasurement(false)}><X className="w-5 h-5"/></button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1 col-span-2">
                <span className="text-[10px] text-neutral-500 uppercase font-black px-1">Peso (kg)</span>
                <input 
                  type="number"
                  value={newMeasurement.weight}
                  onChange={e => setNewMeasurement({...newMeasurement, weight: Number(e.target.value)})}
                  className="w-full bg-neutral-900 border border-border-dark rounded-xl p-3 font-bold"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-neutral-500 uppercase font-black px-1">Cintura (cm)</span>
                <input 
                  type="number"
                  value={newMeasurement.waist}
                  onChange={e => setNewMeasurement({...newMeasurement, waist: Number(e.target.value)})}
                  className="w-full bg-neutral-900 border border-border-dark rounded-xl p-3 font-bold"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-neutral-500 uppercase font-black px-1">Braço (cm)</span>
                <input 
                  type="number"
                  value={newMeasurement.arms}
                  onChange={e => setNewMeasurement({...newMeasurement, arms: Number(e.target.value)})}
                  className="w-full bg-neutral-900 border border-border-dark rounded-xl p-3 font-bold"
                />
              </div>
            </div>
            <button onClick={handleAddMeasurementLocal} className="btn-primary w-full py-4 text-lg">Salvar Medidas</button>
          </Card>
        </div>
      )}
    </div>
  );
}
