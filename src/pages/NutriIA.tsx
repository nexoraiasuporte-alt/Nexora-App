import { useState, useRef } from 'react';
import {
  Camera,
  Plus,
  Flame,
  Zap,
  CheckCircle2,
  Scan,
  RotateCcw,
  ChevronRight,
  Beef,
  Wheat,
  Droplets,
  UtensilsCrossed,
  TrendingUp,
  X,
} from 'lucide-react';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { toast } from 'sonner';

interface FoodItem {
  name: string;
  portion: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface Meal {
  id: number;
  name: string;
  time: string;
  emoji: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  items: string[];
}

type ScanState = 'idle' | 'preview' | 'scanning' | 'result';

const FOOD_RESULTS: FoodItem[] = [
  { name: 'Frango Grelhado', portion: '200g', calories: 220, protein: 42, carbs: 0, fat: 5 },
  { name: 'Arroz Integral', portion: '150g (cozido)', calories: 165, protein: 4, carbs: 34, fat: 1 },
  { name: 'Brócolis', portion: '80g', calories: 28, protein: 3, carbs: 5, fat: 0 },
  { name: 'Azeite de Oliva', portion: '1 colher (10ml)', calories: 90, protein: 0, carbs: 0, fat: 10 },
];

const initialMeals: Meal[] = [
  {
    id: 1,
    name: 'Café da Manhã',
    time: '07:30',
    emoji: '🌅',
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
    emoji: '☀️',
    calories: 720,
    protein: 52,
    carbs: 68,
    fat: 22,
    items: ['Frango grelhado 200g', 'Arroz integral', 'Salada'],
  },
];

const FAKE_IMAGE = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80';

export default function NutriIA() {
  const [meals, setMeals] = useState<Meal[]>(initialMeals);
  const [scanState, setScanState] = useState<ScanState>('idle');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [selectedItems, setSelectedItems] = useState<boolean[]>(FOOD_RESULTS.map(() => true));
  const fileInputRef = useRef<HTMLInputElement>(null);

  const totalCals = meals.reduce((s, m) => s + m.calories, 0);
  const totalProt = meals.reduce((s, m) => s + m.protein, 0);
  const totalCarbs = meals.reduce((s, m) => s + m.carbs, 0);
  const totalFat = meals.reduce((s, m) => s + m.fat, 0);

  const calGoal = 2200;
  const protGoal = 156;

  const calPct = Math.min((totalCals / calGoal) * 100, 100);

  const handlePhotoCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setCapturedImage(ev.target?.result as string);
      setScanState('preview');
    };
    reader.readAsDataURL(file);
  };

  const handleFakeCapture = () => {
    setCapturedImage(FAKE_IMAGE);
    setScanState('preview');
  };

  const handleAnalyze = () => {
    setScanState('scanning');
    setTimeout(() => {
      setScanState('result');
    }, 2200);
  };

  const handleAddMeal = () => {
    const selected = FOOD_RESULTS.filter((_, i) => selectedItems[i]);
    if (selected.length === 0) {
      toast.error('Selecione ao menos um alimento');
      return;
    }
    const totals = selected.reduce(
      (acc, f) => ({
        cal: acc.cal + f.calories,
        prot: acc.prot + f.protein,
        carbs: acc.carbs + f.carbs,
        fat: acc.fat + f.fat,
      }),
      { cal: 0, prot: 0, carbs: 0, fat: 0 }
    );
    const newMeal: Meal = {
      id: Date.now(),
      name: 'Refeição Escaneada',
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      emoji: '📸',
      calories: totals.cal,
      protein: totals.prot,
      carbs: totals.carbs,
      fat: totals.fat,
      items: selected.map((f) => f.name),
    };
    setMeals((prev) => [...prev, newMeal]);
    setScanState('idle');
    setCapturedImage(null);
    setSelectedItems(FOOD_RESULTS.map(() => true));
    toast.success('Refeição adicionada!', { description: '+2 pontos por registrar alimentação' });
  };

  const handleReset = () => {
    setScanState('idle');
    setCapturedImage(null);
    setSelectedItems(FOOD_RESULTS.map(() => true));
  };

  const toggleItem = (i: number) => {
    setSelectedItems((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  };

  const selectedTotals = FOOD_RESULTS.filter((_, i) => selectedItems[i]).reduce(
    (acc, f) => ({ cal: acc.cal + f.calories, prot: acc.prot + f.protein }),
    { cal: 0, prot: 0 }
  );

  return (
    <MobileLayout>
      {/* Header */}
      <div className="px-5 pt-5 pb-3 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-foreground">Nutrição IA</h1>
          <p className="text-muted-foreground text-xs font-medium mt-0.5">Segunda, 10 Mar</p>
        </div>
        <div className="flex items-center gap-1.5 bg-primary bg-opacity-15 px-3 py-1.5 rounded-full">
          <Zap size={13} className="text-primary" />
          <span className="text-primary text-xs font-bold">IA Ativa</span>
        </div>
      </div>

      {/* ===== IDLE STATE: Calories Summary + Scanner ===== */}
      {scanState === 'idle' && (
        <>
          {/* Calories ring card */}
          <div className="mx-5 bg-card rounded-3xl p-5 border border-border">
            <div className="flex items-center gap-4">
              {/* Ring */}
              <div className="relative w-20 h-20 flex-shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="32" fill="none" stroke="currentColor" strokeWidth="7" className="text-secondary" />
                  <circle
                    cx="40"
                    cy="40"
                    r="32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeDasharray={`${(calPct / 100) * 201} 201`}
                    strokeLinecap="round"
                    className="text-primary transition-all"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-foreground font-black text-base leading-none">{totalCals}</span>
                  <span className="text-muted-foreground text-[9px] font-medium">kcal</span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-xs font-semibold">Meta</span>
                  <span className="text-foreground text-xs font-bold">{calGoal} kcal</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-xs font-semibold">Restante</span>
                  <span className="text-primary text-xs font-bold">{Math.max(calGoal - totalCals, 0)} kcal</span>
                </div>
                <div className="pt-1 border-t border-border grid grid-cols-3 gap-1">
                  {[
                    { label: 'Prot', value: totalProt, unit: 'g', color: 'text-chart-5' },
                    { label: 'Carb', value: totalCarbs, unit: 'g', color: 'text-chart-2' },
                    { label: 'Gord', value: totalFat, unit: 'g', color: 'text-chart-4' },
                  ].map((m) => (
                    <div key={m.label} className="text-center">
                      <p className={`text-sm font-black ${m.color}`}>{m.value}</p>
                      <p className="text-muted-foreground text-[10px]">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Protein progress */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                  <Beef size={12} className="text-chart-5" />
                  <span className="text-xs font-bold text-chart-5">Proteína</span>
                </div>
                <span className="text-xs text-muted-foreground font-semibold">{totalProt}g / {protGoal}g</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-chart-5 rounded-full transition-all"
                  style={{ width: `${Math.min((totalProt / protGoal) * 100, 100)}%` }}
                />
              </div>
              {totalProt >= protGoal * 0.9 && (
                <div className="mt-2 flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-primary" />
                  <span className="text-primary text-xs font-bold">Meta de proteína atingida! +5 pts</span>
                </div>
              )}
            </div>
          </div>

          {/* AI Scanner Button */}
          <div className="mx-5 mt-4">
            <button
              onClick={handleFakeCapture}
              className="w-full bg-card border-2 border-dashed border-primary rounded-3xl p-6 flex flex-col items-center gap-3"
            >
              <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-2xl flex items-center justify-center relative">
                <Camera size={30} className="text-primary" />
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                  <Zap size={10} className="text-primary-foreground" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-foreground font-black text-base">Fotografar Refeição</p>
                <p className="text-muted-foreground text-xs mt-1">A IA identifica alimentos e calcula os macros automaticamente</p>
              </div>
              <div className="flex items-center gap-2 bg-primary px-4 py-2 rounded-full">
                <Scan size={14} className="text-primary-foreground" />
                <span className="text-primary-foreground text-sm font-bold">Analisar com IA</span>
              </div>
            </button>
            {/* Hidden file input fallback */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handlePhotoCapture}
            />
          </div>

          {/* Meals list */}
          <div className="px-5 mt-5 mb-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-black text-foreground">Refeições de Hoje</h3>
              <span className="text-muted-foreground text-xs font-semibold">{meals.length} registradas</span>
            </div>
            <div className="space-y-2.5">
              {meals.map((meal) => (
                <div key={meal.id} className="bg-card rounded-2xl p-4 border border-border">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-base">{meal.emoji}</span>
                        <p className="text-foreground font-bold text-sm">{meal.name}</p>
                        <span className="text-muted-foreground text-xs">{meal.time}</span>
                      </div>
                      <p className="text-muted-foreground text-xs mb-2">{meal.items.join(' · ')}</p>
                      <div className="flex gap-3">
                        <div className="flex items-center gap-1">
                          <Flame size={11} className="text-primary" />
                          <span className="text-xs font-bold text-foreground">{meal.calories}</span>
                          <span className="text-xs text-muted-foreground">kcal</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Beef size={10} className="text-chart-5" />
                          <span className="text-xs text-muted-foreground">{meal.protein}g</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Wheat size={10} className="text-chart-2" />
                          <span className="text-xs text-muted-foreground">{meal.carbs}g</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Droplets size={10} className="text-chart-4" />
                          <span className="text-xs text-muted-foreground">{meal.fat}g</span>
                        </div>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-muted-foreground mt-1 flex-shrink-0" />
                  </div>
                </div>
              ))}

              <button
                onClick={handleFakeCapture}
                className="w-full h-12 border border-dashed border-border rounded-2xl flex items-center justify-center gap-2 text-muted-foreground text-sm font-semibold"
              >
                <Plus size={16} /> Adicionar refeição
              </button>
            </div>
          </div>

          {/* AI Tip card */}
          <div className="mx-5 mb-6 bg-card border border-border rounded-2xl p-4 flex items-start gap-3">
            <div className="w-9 h-9 bg-primary bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
              <TrendingUp size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-foreground font-bold text-sm">Dica da IA</p>
              <p className="text-muted-foreground text-xs mt-0.5">
                Você está com déficit de {Math.max(protGoal - totalProt, 0)}g de proteína. Adicione um lanche proteico à tarde para bater a meta!
              </p>
            </div>
          </div>
        </>
      )}

      {/* ===== PREVIEW STATE: Photo captured, waiting to analyze ===== */}
      {scanState === 'preview' && capturedImage && (
        <div className="mx-5 mt-2">
          <div className="relative rounded-3xl overflow-hidden border border-border" style={{ height: '260px' }}>
            <img src={capturedImage} alt="Refeição" className="w-full h-full object-cover" />
            {/* Overlay grid */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="border-2 border-primary rounded-2xl w-48 h-48 opacity-70" />
            </div>
            {/* Corner marks */}
            <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-primary rounded-tl-lg" />
            <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-primary rounded-tr-lg" />
            <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-primary rounded-bl-lg" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-primary rounded-br-lg" />
            {/* Reset button */}
            <button
              onClick={handleReset}
              className="absolute top-3 right-3 w-8 h-8 bg-card bg-opacity-80 rounded-full flex items-center justify-center"
            >
              <X size={16} className="text-foreground" />
            </button>
          </div>

          <div className="mt-4 bg-card rounded-2xl p-4 border border-border flex items-center gap-3">
            <UtensilsCrossed size={18} className="text-primary flex-shrink-0" />
            <p className="text-muted-foreground text-sm flex-1">
              Foto capturada! Clique em <span className="text-foreground font-bold">Analisar</span> para a IA identificar os alimentos.
            </p>
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={handleReset}
              className="flex-1 h-13 bg-secondary rounded-2xl flex items-center justify-center gap-2 font-bold text-foreground text-sm"
              style={{ height: '52px' }}
            >
              <RotateCcw size={16} /> Nova foto
            </button>
            <button
              onClick={handleAnalyze}
              className="flex-1 h-13 bg-primary rounded-2xl flex items-center justify-center gap-2 font-bold text-primary-foreground text-sm"
              style={{ height: '52px' }}
            >
              <Scan size={16} /> Analisar com IA
            </button>
          </div>
        </div>
      )}

      {/* ===== SCANNING STATE: AI processing ===== */}
      {scanState === 'scanning' && capturedImage && (
        <div className="mx-5 mt-2">
          <div className="relative rounded-3xl overflow-hidden border border-primary border-opacity-50" style={{ height: '260px' }}>
            <img src={capturedImage} alt="Refeição" className="w-full h-full object-cover opacity-60" />
            {/* Scanning line animation */}
            <div className="absolute inset-0 flex items-center justify-center flex-col gap-4">
              <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center border-2 border-primary animate-pulse">
                <Scan size={22} className="text-primary" />
              </div>
              <div className="bg-card bg-opacity-90 rounded-2xl px-5 py-3 text-center">
                <p className="text-foreground font-black text-sm">Analisando com IA...</p>
                <p className="text-muted-foreground text-xs mt-1">Identificando alimentos e nutrientes</p>
              </div>
            </div>
            {/* Animated scan bars */}
            <div className="absolute inset-x-6 top-1/3 h-0.5 bg-primary opacity-60 animate-pulse" />
          </div>

          <div className="mt-4 space-y-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-14 bg-secondary rounded-2xl animate-pulse"
                style={{ opacity: 1 - i * 0.25 }}
              />
            ))}
          </div>
        </div>
      )}

      {/* ===== RESULT STATE: AI identified foods ===== */}
      {scanState === 'result' && (
        <div className="mx-5 mt-2 mb-6">
          {/* Photo thumbnail + success */}
          <div className="flex items-center gap-3 bg-card border border-primary border-opacity-40 rounded-2xl p-3 mb-4">
            {capturedImage && (
              <img src={capturedImage} alt="" className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
            )}
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <CheckCircle2 size={15} className="text-primary" />
                <p className="text-foreground font-black text-sm">IA identificou sua refeição!</p>
              </div>
              <p className="text-muted-foreground text-xs">{FOOD_RESULTS.length} alimentos detectados</p>
            </div>
          </div>

          {/* Totals bar */}
          <div className="bg-secondary rounded-2xl px-4 py-3 mb-3 flex items-center justify-between">
            <div className="text-center">
              <p className="text-foreground font-black text-lg">{selectedTotals.cal}</p>
              <p className="text-muted-foreground text-[10px] font-semibold uppercase">kcal</p>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="text-center">
              <p className="text-chart-5 font-black text-lg">{selectedTotals.prot}g</p>
              <p className="text-muted-foreground text-[10px] font-semibold uppercase">Proteína</p>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="text-center">
              <p className="text-muted-foreground text-xs font-semibold">Selecione os</p>
              <p className="text-muted-foreground text-xs font-semibold">alimentos</p>
            </div>
          </div>

          {/* Food items list */}
          <div className="space-y-2 mb-4">
            {FOOD_RESULTS.map((food, i) => (
              <button
                key={i}
                onClick={() => toggleItem(i)}
                className={`w-full flex items-center gap-3 p-3.5 rounded-2xl border transition-all text-left ${
                  selectedItems[i]
                    ? 'bg-card border-primary border-opacity-50'
                    : 'bg-secondary border-border opacity-60'
                }`}
              >
                {/* Checkbox */}
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                    selectedItems[i] ? 'bg-primary border-primary' : 'border-border bg-transparent'
                  }`}
                >
                  {selectedItems[i] && <CheckCircle2 size={12} className="text-primary-foreground" />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-foreground font-bold text-sm">{food.name}</p>
                    <div className="flex items-center gap-1">
                      <Flame size={11} className="text-primary" />
                      <span className="text-foreground font-bold text-xs">{food.calories}</span>
                      <span className="text-muted-foreground text-xs">kcal</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-muted-foreground text-xs">{food.portion}</span>
                    <span className="text-chart-5 text-xs font-semibold">{food.protein}g prot</span>
                    <span className="text-chart-2 text-xs font-semibold">{food.carbs}g carb</span>
                    <span className="text-chart-4 text-xs font-semibold">{food.fat}g gord</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="w-12 h-13 bg-secondary rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ height: '52px', width: '52px' }}
            >
              <RotateCcw size={18} className="text-muted-foreground" />
            </button>
            <button
              onClick={handleAddMeal}
              className="flex-1 bg-primary rounded-2xl flex items-center justify-center gap-2 font-bold text-primary-foreground text-sm"
              style={{ height: '52px' }}
            >
              <Plus size={18} /> Adicionar ao Diário
            </button>
          </div>

          <p className="text-center text-muted-foreground text-xs mt-3">
            Ganhe <span className="text-primary font-bold">+2 pontos</span> ao registrar cada refeição
          </p>
        </div>
      )}
    </MobileLayout>
  );
}
