import { useState, useRef } from 'react';
import { TrendingDown, Camera, CheckCircle2, Dumbbell, Flame, Zap } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  Cell,
} from 'recharts';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { weightHistory, weeklyProgress, mockUser } from '@/lib/nexora-data';
import { toast } from 'sonner';

const CustomTooltipWeight = ({ active, payload }: { active?: boolean; payload?: Array<{ value: number; payload: { week: string } }> }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-xl px-3 py-2 shadow-lg">
        <p className="text-primary font-black text-sm">{payload[0].value}kg</p>
      </div>
    );
  }
  return null;
};

export default function Progresso() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [afterPhoto, setAfterPhoto] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'peso' | 'treinos' | 'fotos'>('peso');

  const handleAfterPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setAfterPhoto(ev.target?.result as string);
      toast.success('Foto adicionada! A IA vai analisar sua evolução.');
    };
    reader.readAsDataURL(file);
  };

  const totalTreinos = weeklyProgress.filter((d) => d.treinos > 0).length;
  const totalCalBurned = weeklyProgress.reduce((s, d) => s + (d.treinos > 0 ? 320 : 0), 0);

  const tabs = [
    { key: 'peso' as const, label: 'Peso' },
    { key: 'treinos' as const, label: 'Treinos' },
    { key: 'fotos' as const, label: 'Fotos' },
  ];

  return (
    <MobileLayout>
      {/* Header */}
      <div className="px-5 pt-6 pb-2">
        <h1 className="text-2xl font-black text-foreground">Progresso</h1>
        <p className="text-muted-foreground text-sm">Sua evolução em detalhes</p>
      </div>

      {/* Summary stats */}
      <div className="px-5 mt-3">
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Peso atual', value: `${mockUser.weight}kg`, sub: '-4kg total', icon: TrendingDown, color: 'text-primary' },
            { label: 'Treinos', value: String(totalTreinos), sub: 'essa semana', icon: Dumbbell, color: 'text-chart-2' },
            { label: 'Calorias', value: `${totalCalBurned}`, sub: 'queimadas', icon: Flame, color: 'text-chart-5' },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="bg-card rounded-2xl border border-border p-3 text-center">
                <Icon size={18} className={`${s.color} mx-auto mb-1`} />
                <p className="text-foreground font-black text-lg leading-tight">{s.value}</p>
                <p className="text-muted-foreground text-xs leading-tight">{s.sub}</p>
                <p className="text-muted-foreground text-xs font-semibold mt-0.5">{s.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 mt-5">
        <div className="flex bg-secondary rounded-2xl p-1 gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab.key
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="px-5 mt-4 pb-6">

        {/* PESO TAB */}
        {activeTab === 'peso' && (
          <div className="space-y-4">
            <div className="bg-card rounded-3xl border border-border p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-sm font-black text-foreground">Evolução de Peso</h3>
                  <p className="text-muted-foreground text-xs">Últimas 7 semanas</p>
                </div>
                <div className="flex items-center gap-1.5 bg-primary bg-opacity-10 px-3 py-1.5 rounded-full">
                  <TrendingDown size={13} className="text-primary" />
                  <span className="text-primary text-xs font-black">-4kg</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={weightHistory}>
                  <defs>
                    <linearGradient id="wGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="week" tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[76, 84]} hide />
                  <Tooltip content={<CustomTooltipWeight />} />
                  <Area type="monotone" dataKey="peso" stroke="var(--primary)" strokeWidth={2.5} fill="url(#wGrad)" dot={{ fill: 'var(--primary)', r: 3, strokeWidth: 0 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <h3 className="text-sm font-black text-foreground">Histórico de Peso</h3>
              </div>
              {weightHistory.map((w, i) => (
                <div key={i} className={`flex items-center justify-between px-4 py-3 ${i < weightHistory.length - 1 ? 'border-b border-border' : ''}`}>
                  <span className="text-foreground text-sm font-medium">{w.week}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-foreground font-black text-sm">{w.peso}kg</span>
                    {i > 0 && (
                      <span className={`text-xs font-bold ${weightHistory[i].peso < weightHistory[i - 1].peso ? 'text-primary' : 'text-destructive'}`}>
                        {weightHistory[i].peso < weightHistory[i - 1].peso ? '▼' : '▲'}
                        {Math.abs(weightHistory[i].peso - weightHistory[i - 1].peso).toFixed(1)}kg
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TREINOS TAB */}
        {activeTab === 'treinos' && (
          <div className="space-y-4">
            <div className="bg-card rounded-3xl border border-border p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-sm font-black text-foreground">Treinos por Dia</h3>
                  <p className="text-muted-foreground text-xs">Semana atual</p>
                </div>
                <div className="flex items-center gap-1.5 bg-chart-2 bg-opacity-10 px-3 py-1.5 rounded-full">
                  <Dumbbell size={13} className="text-chart-2" />
                  <span className="text-chart-2 text-xs font-black">{totalTreinos}/7 dias</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={140}>
                <BarChart data={weeklyProgress} barSize={28}>
                  <XAxis dataKey="day" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip
                    cursor={false}
                    content={({ active, payload }) =>
                      active && payload?.length ? (
                        <div className="bg-card border border-border rounded-xl px-3 py-2">
                          <p className="text-primary font-black text-sm">{(payload[0].payload as { treinos: number }).treinos > 0 ? 'Treinou!' : 'Descanso'}</p>
                        </div>
                      ) : null
                    }
                  />
                  <Bar dataKey="treinos" radius={[6, 6, 0, 0]}>
                    {weeklyProgress.map((entry, index) => (
                      <Cell key={index} fill={entry.treinos > 0 ? 'var(--primary)' : 'var(--secondary)'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <h3 className="text-sm font-black text-foreground">Detalhes Semanais</h3>
              </div>
              {weeklyProgress.map((d, i) => (
                <div key={i} className={`flex items-center gap-3 px-4 py-3 ${i < weeklyProgress.length - 1 ? 'border-b border-border' : ''}`}>
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${d.treinos > 0 ? 'bg-primary' : 'bg-secondary'}`}>
                    {d.treinos > 0 ? <CheckCircle2 size={16} className="text-primary-foreground" /> : <Dumbbell size={14} className="text-muted-foreground" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-foreground font-bold text-sm">{d.day}</p>
                    <p className="text-muted-foreground text-xs">{d.treinos > 0 ? `${d.calorias} kcal` : 'Dia de descanso'}</p>
                  </div>
                  {d.treinos > 0 && (
                    <div className="flex items-center gap-1 bg-primary bg-opacity-10 px-2 py-1 rounded-full">
                      <Zap size={11} className="text-primary" />
                      <span className="text-primary text-xs font-bold">+35 XP</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Treinos no mês', value: '8', color: 'text-primary' },
                { label: 'Sequência atual', value: `${mockUser.streak}d`, color: 'text-chart-5' },
                { label: 'XP ganho', value: String(mockUser.xp), color: 'text-chart-2' },
                { label: 'Pontos ganhos', value: String(mockUser.points), color: 'text-chart-4' },
              ].map((s) => (
                <div key={s.label} className="bg-card rounded-2xl border border-border p-4">
                  <p className="text-muted-foreground text-xs font-semibold mb-1">{s.label}</p>
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FOTOS TAB */}
        {activeTab === 'fotos' && (
          <div className="space-y-4">
            <div className="bg-card rounded-2xl border border-border p-4">
              <p className="text-foreground font-bold text-sm mb-1">Comparação Antes & Depois</p>
              <p className="text-muted-foreground text-xs">A IA analisa sua transformação e mostra os avanços.</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Before */}
              <div className="flex flex-col gap-2">
                <p className="text-muted-foreground text-xs font-bold text-center uppercase tracking-wider">Antes</p>
                <div className="bg-secondary rounded-2xl border border-border overflow-hidden flex flex-col items-center justify-center" style={{ height: '200px' }}>
                  <div className="flex flex-col items-center gap-2 p-4">
                    <Camera size={28} className="text-muted-foreground" />
                    <p className="text-muted-foreground text-xs text-center font-medium">Jan 2025 · 82kg</p>
                    <p className="text-muted-foreground text-xs text-center opacity-60">Foto inicial</p>
                  </div>
                </div>
              </div>

              {/* After */}
              <div className="flex flex-col gap-2">
                <p className="text-primary text-xs font-bold text-center uppercase tracking-wider">Agora</p>
                <button
                  className="bg-secondary rounded-2xl border border-dashed border-primary overflow-hidden flex flex-col items-center justify-center"
                  style={{ height: '200px' }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {afterPhoto ? (
                    <img src={afterPhoto} alt="Depois" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex flex-col items-center gap-2 p-4">
                      <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-2xl flex items-center justify-center">
                        <Camera size={24} className="text-primary" />
                      </div>
                      <p className="text-primary text-xs font-bold text-center">Adicionar Foto</p>
                      <p className="text-muted-foreground text-xs text-center opacity-70">Hoje · {mockUser.weight}kg</p>
                    </div>
                  )}
                </button>
                <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAfterPhoto} />
              </div>
            </div>

            {afterPhoto ? (
              <div className="bg-card rounded-2xl border border-primary border-opacity-40 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 size={16} className="text-primary" />
                  <p className="text-foreground font-bold text-sm">Análise da IA</p>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Excelente progresso! Detectamos redução de gordura corporal e melhora na definição muscular. Continue com a consistência!
                </p>
              </div>
            ) : (
              <div className="bg-card rounded-2xl border border-border p-4">
                <p className="text-muted-foreground text-xs text-center leading-relaxed">
                  Adicione uma foto atual para a IA comparar com seu progresso e mostrar sua evolução.
                </p>
              </div>
            )}

            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <h3 className="text-sm font-black text-foreground">Conquistas de Progresso</h3>
              </div>
              {[
                { label: 'Primeiro treino concluído', done: true, date: 'Jan 2025' },
                { label: '-2kg perdidos', done: true, date: 'Fev 2025' },
                { label: '-4kg perdidos', done: true, date: 'Mar 2025' },
                { label: '-6kg perdidos', done: false, date: 'Meta' },
                { label: '-10kg perdidos', done: false, date: 'Meta' },
              ].map((m, i, arr) => (
                <div key={i} className={`flex items-center gap-3 px-4 py-3 ${i < arr.length - 1 ? 'border-b border-border' : ''}`}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center ${m.done ? 'bg-primary' : 'bg-secondary'}`}>
                    {m.done ? <CheckCircle2 size={14} className="text-primary-foreground" /> : <div className="w-2 h-2 rounded-full bg-muted-foreground" />}
                  </div>
                  <span className={`flex-1 text-sm font-medium ${m.done ? 'text-foreground' : 'text-muted-foreground'}`}>{m.label}</span>
                  <span className={`text-xs font-semibold ${m.done ? 'text-primary' : 'text-muted-foreground'}`}>{m.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </MobileLayout>
  );
}
