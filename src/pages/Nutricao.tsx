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
    { label: 'Proteína', value: totalProt, goal: protGoal, unit: 'g', color: 'bg-chart-5', textColor: 'text-chart-5' },
    { label: 'Carboidrato', value: totalCarbs, goal: 240, unit: 'g', color: 'bg-chart-2', textColor: 'text-chart-2' },
    { label: 'Gordura', value: totalFat, goal: 70, unit: 'g', color: 'bg-chart-4', textColor: 'text-chart-4' },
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
          <h1 className="text-lg font-black text-foreground">Nutrição</h1>
          <p className="text-xs text-muted-foreground">Segunda, 10 Mar</p>
        </div>
      </div>

      {/* Calories card */}
      <div className="mx-5 mt-4 bg-card rounded-3xl p-5 border border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">Calorias hoje</p>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-4xl font-black text-foreground">{totalCals}</span>
              <span className="text-muted-foreground text-sm font-medium">/ {calGoal} kcal</span>
            </div>
          </div>
          <div className="relative w-16 h-16">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 56 56">
              <circle cx="28" cy="28" r="22" fill="none" stroke="currentColor" strokeWidth="6" className="text-secondary" />
              <circle
                cx="28"
                cy="28"
                r="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                strokeDasharray={`${(totalCals / calGoal) * 138} 138`}
                strokeLinecap="round"
                className="text-primary"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <Flame size={16} className="text-primary" />
            </div>
          </div>
        </div>

        {/* Macros */}
        <div className="space-y-2.5">
          {macros.map((m) => (
            <div key={m.label}>
              <div className="flex items-center justify-between mb-1">
                <span className={`text-xs font-bold ${m.textColor}`}>{m.label}</span>
                <span className="text-xs text-muted-foreground font-semibold">{m.value}g / {m.goal}g</span>
              </div>
              <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                <div
                  className={`h-full ${m.color} rounded-full transition-all`}
                  style={{ width: `${Math.min((m.value / m.goal) * 100, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Meta proteica check */}
        {totalProt >= protGoal * 0.9 && (
          <div className="mt-3 flex items-center gap-2 bg-primary bg-opacity-10 rounded-xl p-2.5">
            <CheckCircle2 size={16} className="text-primary" />
            <span className="text-primary text-xs font-bold">Meta proteica atingida! +5 pontos</span>
          </div>
        )}
      </div>

      {/* AI Food Scanner */}
      <div className="mx-5 mt-4">
        {!scanning && !analyzed ? (
          <button
            onClick={handleScanMeal}
            className="w-full bg-card border border-dashed border-primary rounded-3xl p-5 flex flex-col items-center gap-3"
          >
            <div className="w-14 h-14 bg-primary bg-opacity-10 rounded-2xl flex items-center justify-center">
              <Camera size={28} className="text-primary" />
            </div>
            <div className="text-center">
              <p className="text-foreground font-bold text-sm">Fotografar Refeição</p>
              <p className="text-muted-foreground text-xs mt-1">A IA analisa calorias e macros automaticamente</p>
            </div>
            <div className="flex items-center gap-1.5 bg-primary bg-opacity-20 px-3 py-1.5 rounded-full">
              <Scan size={12} className="text-primary" />
              <span className="text-primary text-xs font-bold">Analisar com IA</span>
            </div>
          </button>
        ) : scanning ? (
          <div className="w-full bg-card border border-primary border-opacity-50 rounded-3xl p-6 flex flex-col items-center gap-3">
            <div className="w-14 h-14 bg-primary bg-opacity-10 rounded-2xl flex items-center justify-center animate-pulse">
              <Scan size={28} className="text-primary animate-spin" />
            </div>
            <p className="text-foreground font-bold text-sm">Analisando com IA...</p>
            <p className="text-muted-foreground text-xs">Identificando alimentos e calculando macros</p>
          </div>
        ) : (
          <div className="w-full bg-card border border-primary border-opacity-50 rounded-3xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 size={18} className="text-primary" />
              <p className="text-foreground font-bold text-sm">IA identificou sua refeição!</p>
            </div>
            <div className="bg-secondary rounded-2xl p-3 mb-3">
              <p className="text-foreground font-bold text-sm mb-1">Lanche da Tarde</p>
              <p className="text-muted-foreground text-xs">Iogurte grego · Whey protein · Frutas vermelhas</p>
              <div className="flex gap-3 mt-2">
                <span className="text-xs font-bold text-chart-5">28g prot</span>
                <span className="text-xs font-bold text-chart-2">42g carbs</span>
                <span className="text-xs font-bold text-primary">380kcal</span>
              </div>
            </div>
            <Button
              onClick={handleAddAnalyzed}
              className="w-full h-11 rounded-2xl bg-primary text-primary-foreground font-bold text-sm"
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
            <div key={meal.id} className="bg-card rounded-2xl p-4 border border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-foreground font-bold text-sm">{meal.name}</p>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground text-xs">{meal.time}</span>
                  <div className="flex items-center gap-1">
                    <Flame size={12} className="text-chart-5" />
                    <span className="text-foreground font-bold text-xs">{meal.calories}</span>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground text-xs mb-2">{meal.items.join(' · ')}</p>
              <div className="flex gap-3">
                <div className="flex items-center gap-1">
                  <Beef size={11} className="text-chart-5" />
                  <span className="text-xs text-muted-foreground">{meal.protein}g</span>
                </div>
                <div className="flex items-center gap-1">
                  <Wheat size={11} className="text-chart-2" />
                  <span className="text-xs text-muted-foreground">{meal.carbs}g</span>
                </div>
                <div className="flex items-center gap-1">
                  <Droplets size={11} className="text-chart-4" />
                  <span className="text-xs text-muted-foreground">{meal.fat}g</span>
                </div>
              </div>
            </div>
          ))}

          <button className="w-full h-12 border border-dashed border-border rounded-2xl flex items-center justify-center gap-2 text-muted-foreground text-sm font-semibold">
            <Plus size={16} /> Adicionar refeição
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}
