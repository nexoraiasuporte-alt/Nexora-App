import { useState } from 'react';
import { Camera, Plus, Flame, Beef, Wheat, Droplets, CheckCircle2, ChevronLeft, Scan } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { toast } from 'sonner';

interface Meal {
  id: number;
  name: string;
  time: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  items: string[];
}

const initialMeals: Meal[] = [
  {
    id: 1,
    name: 'Café da Manhã',
    time: '07:30',
    calories: 520,
    protein: 38,
    carbs: 52,
    fat: 14,
    items: ['Omelete 3 ovos', 'Aveia com mel', 'Banana'],
  },
  {
    id: 2,
    name: 'Almoço',
    time: '12:00',
    calories: 720,
    protein: 52,
    carbs: 68,
    fat: 22,
    items: ['Frango grelhado 200g', 'Arroz integral', 'Salada'],
  },
];

export default function Nutricao() {
  const navigate = useNavigate();
  const [meals, setMeals] = useState<Meal[]>(initialMeals);
  const [scanning, setScanning] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const totalCals = meals.reduce((s, m) => s + m.calories, 0);
  const totalProt = meals.reduce((s, m) => s + m.protein, 0);
  const totalCarbs = meals.reduce((s, m) => s + m.carbs, 0);
  const totalFat = meals.reduce((s, m) => s + m.fat, 0);

  const calGoal = 2200;
  const protGoal = 160;

  const handleScanMeal = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setAnalyzed(true);
      toast.success('Refeição analisada pela IA!', {
        description: '+2 pontos por registrar alimentação',
      });
    }, 2000);
  };

  const handleAddAnalyzed = () => {
    const newMeal: Meal = {
      id: 3,
      name: 'Lanche da Tarde',
      time: '15:30',
      calories: 380,
      protein: 28,
      carbs: 42,
      fat: 10,
      items: ['Iogurte grego', 'Whey protein', 'Frutas vermelhas'],
    };
    setMeals([...meals, newMeal]);
    setAnalyzed(false);
    toast.success('+2 pontos adicionados à carteira!');
  };

  const macros = [
    { label: 'Proteína', value: totalProt, goal: protGoal, unit: 'g', color: 'oklch(0.60 0.22 20)', track: 'oklch(0.60 0.22 20 / 0.25)' },
    { label: 'Carboidrato', value: totalCarbs, goal: 240, unit: 'g', color: 'oklch(0.55 0.22 298)', track: 'oklch(0.55 0.22 298 / 0.25)' },
    { label: 'Gordura', value: totalFat, goal: 70, unit: 'g', color: 'oklch(0.70 0.18 180)', track: 'oklch(0.70 0.18 180 / 0.25)' },
  ];

  return (
    <MobileLayout>
      {/* Header */}
      <div className="px-5 pt-4 flex items-center gap-3">
        <button
          onClick={() => navigate('/dashboard')}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'oklch(0.13 0.013 264)', border: '1px solid oklch(0.62 0.22 252 / 0.2)' }}
        >
          <ChevronLeft size={20} style={{ color: 'oklch(0.72 0.22 252)' }} />
        </button>
        <div>
          <h1 className="text-lg font-black text-foreground">Nutrição</h1>
          <p className="text-xs text-muted-foreground">
            {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'short' })}
          </p>
        </div>
      </div>

      {/* Calories card */}
      <div
        className="mx-5 mt-4 rounded-3xl p-5"
        style={{ background: 'oklch(0.11 0.012 264)', border: '1px solid oklch(0.62 0.22 252 / 0.18)' }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'oklch(0.45 0.02 264)' }}>
              Calorias hoje
            </p>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-4xl font-black text-foreground">{totalCals}</span>
              <span className="text-sm font-medium" style={{ color: 'oklch(0.50 0.02 264)' }}>/ {calGoal} kcal</span>
            </div>
          </div>
          {/* Circular progress */}
          <div className="relative w-16 h-16">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 56 56">
              <circle cx="28" cy="28" r="22" fill="none" stroke="oklch(0.16 0.015 264)" strokeWidth="6" />
              <circle
                cx="28" cy="28" r="22" fill="none"
                stroke="oklch(0.62 0.22 252)"
                strokeWidth="6"
                strokeDasharray={`${(totalCals / calGoal) * 138} 138`}
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 4px oklch(0.62 0.22 252 / 0.7))' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <Flame size={16} style={{ color: 'oklch(0.80 0.22 252)', filter: 'drop-shadow(0 0 3px oklch(0.62 0.22 252 / 0.8))' }} />
            </div>
          </div>
        </div>

        {/* Macros */}
        <div className="space-y-3">
          {macros.map((m) => (
            <div key={m.label}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold" style={{ color: m.color }}>{m.label}</span>
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ color: m.color, background: m.track }}
                >
                  {m.value}g / {m.goal}g
                </span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: 'oklch(0.16 0.015 264)' }}>
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.min((m.value / m.goal) * 100, 100)}%`,
                    background: m.color,
                    boxShadow: `0 0 6px ${m.color}70`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Meta proteica check */}
        {totalProt >= protGoal * 0.9 && (
          <div
            className="mt-3 flex items-center gap-2 rounded-xl p-2.5"
            style={{ background: 'oklch(0.62 0.22 252 / 0.12)', border: '1px solid oklch(0.62 0.22 252 / 0.3)' }}
          >
            <CheckCircle2 size={16} style={{ color: 'oklch(0.80 0.22 252)' }} />
            <span className="text-xs font-black" style={{ color: 'oklch(0.85 0.18 252)' }}>
              Meta proteica atingida! +5 pontos
            </span>
          </div>
        )}
      </div>

      {/* AI Food Scanner */}
      <div className="mx-5 mt-4">
        {!scanning && !analyzed ? (
          <button
            onClick={handleScanMeal}
            className="w-full rounded-3xl p-5 flex flex-col items-center gap-3 transition-all active:scale-98"
            style={{
              background: 'oklch(0.11 0.012 264)',
              border: '1.5px dashed oklch(0.62 0.22 252 / 0.45)',
            }}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: 'oklch(0.62 0.22 252 / 0.15)', boxShadow: '0 0 16px oklch(0.62 0.22 252 / 0.2)' }}
            >
              <Camera size={28} style={{ color: 'oklch(0.80 0.22 252)', filter: 'drop-shadow(0 0 4px oklch(0.62 0.22 252 / 0.7))' }} />
            </div>
            <div className="text-center">
              <p className="text-foreground font-bold text-sm">Fotografar Refeição</p>
              <p className="text-muted-foreground text-xs mt-1">A IA analisa calorias e macros automaticamente</p>
            </div>
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
              style={{
                background: 'oklch(0.62 0.22 252 / 0.20)',
                border: '1px solid oklch(0.62 0.22 252 / 0.45)',
                boxShadow: '0 0 8px oklch(0.62 0.22 252 / 0.25)',
              }}
            >
              <Scan size={12} style={{ color: 'oklch(0.80 0.22 252)' }} />
              <span className="text-xs font-black" style={{ color: 'oklch(0.85 0.18 252)' }}>Analisar com IA</span>
            </div>
          </button>
        ) : scanning ? (
          <div
            className="w-full rounded-3xl p-6 flex flex-col items-center gap-3"
            style={{ background: 'oklch(0.11 0.012 264)', border: '1px solid oklch(0.62 0.22 252 / 0.35)' }}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center animate-pulse"
              style={{ background: 'oklch(0.62 0.22 252 / 0.15)' }}
            >
              <Scan size={28} className="animate-spin" style={{ color: 'oklch(0.80 0.22 252)' }} />
            </div>
            <p className="text-foreground font-bold text-sm">Analisando com IA...</p>
            <p className="text-muted-foreground text-xs">Identificando alimentos e calculando macros</p>
          </div>
        ) : (
          <div
            className="w-full rounded-3xl p-4"
            style={{ background: 'oklch(0.11 0.012 264)', border: '1px solid oklch(0.62 0.22 252 / 0.35)' }}
          >
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 size={18} style={{ color: 'oklch(0.80 0.22 252)' }} />
              <p className="font-bold text-sm" style={{ color: 'oklch(0.85 0.18 252)' }}>IA identificou sua refeição!</p>
            </div>
            <div className="rounded-2xl p-3 mb-3" style={{ background: 'oklch(0.16 0.015 264)' }}>
              <p className="text-foreground font-bold text-sm mb-1">Lanche da Tarde</p>
              <p className="text-muted-foreground text-xs">Iogurte grego · Whey protein · Frutas vermelhas</p>
              <div className="flex gap-3 mt-2">
                <span className="text-xs font-black px-2 py-0.5 rounded-full" style={{ color: 'oklch(0.75 0.20 20)', background: 'oklch(0.60 0.22 20 / 0.15)' }}>28g prot</span>
                <span className="text-xs font-black px-2 py-0.5 rounded-full" style={{ color: 'oklch(0.72 0.18 298)', background: 'oklch(0.55 0.22 298 / 0.15)' }}>42g carbs</span>
                <span className="text-xs font-black px-2 py-0.5 rounded-full" style={{ color: 'oklch(0.80 0.22 252)', background: 'oklch(0.62 0.22 252 / 0.15)' }}>380kcal</span>
              </div>
            </div>
            <Button
              onClick={handleAddAnalyzed}
              className="w-full h-11 rounded-2xl font-bold text-sm"
              style={{ background: 'oklch(0.62 0.22 252)', color: 'oklch(0.97 0 0)', boxShadow: '0 0 14px oklch(0.62 0.22 252 / 0.35)' }}
            >
              <Plus size={16} className="mr-1" /> Adicionar ao Diário
            </Button>
          </div>
        )}
      </div>

      {/* Meals list */}
      <div className="px-5 mt-4 mb-6">
        <h3 className="text-sm font-black text-foreground mb-3">Refeições de Hoje</h3>
        <div className="space-y-3">
          {meals.map((meal) => (
            <div
              key={meal.id}
              className="rounded-2xl p-4"
              style={{ background: 'oklch(0.11 0.012 264)', border: '1px solid oklch(0.62 0.22 252 / 0.12)' }}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-foreground font-bold text-sm">{meal.name}</p>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground text-xs">{meal.time}</span>
                  <div
                    className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                    style={{ background: 'oklch(0.62 0.22 252 / 0.15)', border: '1px solid oklch(0.62 0.22 252 / 0.3)' }}
                  >
                    <Flame size={11} style={{ color: 'oklch(0.80 0.22 252)' }} />
                    <span className="font-black text-xs" style={{ color: 'oklch(0.85 0.18 252)' }}>{meal.calories}</span>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground text-xs mb-2.5">{meal.items.join(' · ')}</p>
              <div className="flex gap-2">
                <div
                  className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                  style={{ background: 'oklch(0.60 0.22 20 / 0.12)', border: '1px solid oklch(0.60 0.22 20 / 0.3)' }}
                >
                  <Beef size={11} style={{ color: 'oklch(0.75 0.20 20)' }} />
                  <span className="text-xs font-bold" style={{ color: 'oklch(0.75 0.20 20)' }}>{meal.protein}g</span>
                </div>
                <div
                  className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                  style={{ background: 'oklch(0.55 0.22 298 / 0.12)', border: '1px solid oklch(0.55 0.22 298 / 0.3)' }}
                >
                  <Wheat size={11} style={{ color: 'oklch(0.72 0.18 298)' }} />
                  <span className="text-xs font-bold" style={{ color: 'oklch(0.72 0.18 298)' }}>{meal.carbs}g</span>
                </div>
                <div
                  className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                  style={{ background: 'oklch(0.70 0.18 180 / 0.12)', border: '1px solid oklch(0.70 0.18 180 / 0.3)' }}
                >
                  <Droplets size={11} style={{ color: 'oklch(0.70 0.18 180)' }} />
                  <span className="text-xs font-bold" style={{ color: 'oklch(0.70 0.18 180)' }}>{meal.fat}g</span>
                </div>
              </div>
            </div>
          ))}

          <button
            className="w-full h-12 rounded-2xl flex items-center justify-center gap-2 text-sm font-bold transition-all"
            style={{
              background: 'oklch(0.62 0.22 252 / 0.08)',
              border: '1.5px dashed oklch(0.62 0.22 252 / 0.35)',
              color: 'oklch(0.72 0.20 252)',
            }}
          >
            <Plus size={16} /> Adicionar refeição
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}
