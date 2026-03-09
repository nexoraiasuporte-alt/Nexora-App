import { useNavigate } from 'react-router-dom';
import { ChevronLeft, TrendingDown, Camera, Image } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { weightHistory, weeklyProgress, mockUser } from '@/lib/nexora-data';

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ value: number }> }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-xl px-3 py-2">
        <p className="text-primary font-black text-sm">{payload[0].value}kg</p>
      </div>
    );
  }
  return null;
};

export default function Progresso() {
  const navigate = useNavigate();

  const stats = [
    { label: 'Peso Inicial', value: '82kg', sub: 'Jan 2025' },
    { label: 'Peso Atual', value: `${mockUser.weight}kg`, sub: 'Hoje' },
    { label: 'Total Perdido', value: '-4kg', sub: '2 meses', positive: true },
    { label: 'IMC', value: '24.6', sub: 'Normal' },
  ];

  return (
    <MobileLayout>
      {/* Header */}
      <div className="px-5 pt-4 flex items-center gap-3">
        <button
          onClick={() => navigate('/dashboard')}
          className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center"
        >
          <ChevronLeft size={20} className="text-foreground" />
        </button>
        <div>
          <h1 className="text-lg font-black text-foreground">Progresso</h1>
          <p className="text-xs text-muted-foreground">Últimas 7 semanas</p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="mx-5 mt-4 grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="bg-card rounded-2xl p-4 border border-border">
            <p className="text-muted-foreground text-xs font-semibold mb-1">{s.label}</p>
            <p className={`text-2xl font-black ${s.positive ? 'text-primary' : 'text-foreground'}`}>
              {s.value}
            </p>
            <p className="text-muted-foreground text-xs mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Weight chart */}
      <div className="mx-5 mt-4 bg-card rounded-3xl p-4 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-black text-foreground">Evolução de Peso</h3>
          <div className="flex items-center gap-1.5 text-primary">
            <TrendingDown size={14} />
            <span className="text-xs font-bold">-4kg</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={140}>
          <AreaChart data={weightHistory}>
            <defs>
              <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="week" tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis domain={[76, 84]} hide />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="peso"
              stroke="var(--primary)"
              strokeWidth={2.5}
              fill="url(#weightGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Weekly training */}
      <div className="mx-5 mt-4 bg-card rounded-3xl p-4 border border-border">
        <h3 className="text-sm font-black text-foreground mb-4">Treinos por Dia</h3>
        <div className="flex items-end justify-between gap-2 h-16">
          {weeklyProgress.map((day, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex flex-col items-center justify-end" style={{ height: '48px' }}>
                <div
                  className={`w-full rounded-t-lg transition-all ${day.treinos > 0 ? 'bg-primary' : 'bg-secondary'}`}
                  style={{ height: day.treinos > 0 ? '100%' : '20%' }}
                />
              </div>
              <span className="text-muted-foreground text-xs font-semibold">{day.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Body photo comparison */}
      <div className="mx-5 mt-4 mb-6">
        <h3 className="text-sm font-black text-foreground mb-3">Fotos de Progresso</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-card rounded-2xl border border-border overflow-hidden" style={{ height: '160px' }}>
            <div className="h-full flex flex-col items-center justify-center gap-2">
              <Image size={28} className="text-muted-foreground" />
              <div className="text-center">
                <p className="text-foreground font-bold text-xs">Jan 2025</p>
                <p className="text-muted-foreground text-xs">82kg</p>
              </div>
            </div>
          </div>
          <button
            className="bg-card rounded-2xl border border-dashed border-primary overflow-hidden flex flex-col items-center justify-center gap-2"
            style={{ height: '160px' }}
          >
            <div className="w-10 h-10 bg-primary bg-opacity-10 rounded-xl flex items-center justify-center">
              <Camera size={20} className="text-primary" />
            </div>
            <div className="text-center">
              <p className="text-primary font-bold text-xs">Adicionar Foto</p>
              <p className="text-muted-foreground text-xs">Hoje</p>
            </div>
          </button>
        </div>
        <p className="text-muted-foreground text-xs text-center mt-3">
          A IA analisa sua evolução comparando as fotos
        </p>
      </div>
    </MobileLayout>
  );
}
