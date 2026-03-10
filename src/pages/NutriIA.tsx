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
  Lightbulb,
  AlertCircle,
  ImagePlus,
} from 'lucide-react';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { toast } from 'sonner';

// ── Types ────────────────────────────────────────────────────────────────────

interface FoodItem {
  name: string;
  portion: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface AnalysisResult {
  foods: FoodItem[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  feedback: string;
  tips: string[];
  isBalanced: boolean;
}

interface MealLog {
  id: number;
  name: string;
  time: string;
  imageUrl: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  items: string[];
}

type ScanState = 'idle' | 'preview' | 'scanning' | 'result' | 'error';

// ── OpenAI Vision call ────────────────────────────────────────────────────────

async function analyzeImageWithOpenAI(base64Image: string): Promise<AnalysisResult> {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error('ERRO: Variável de ambiente VITE_OPENAI_API_KEY não está definida. Configure o arquivo .env com sua chave da OpenAI.');
  }

  const prompt = `Você é um especialista em nutrição e visão computacional.

Analise esta foto de refeição e retorne um JSON com a seguinte estrutura exata (sem markdown, apenas JSON puro):

{
  "foods": [
    {
      "name": "Nome do alimento",
      "portion": "Quantidade estimada (ex: 200g, 1 unidade)",
      "calories": 000,
      "protein": 00,
      "carbs": 00,
      "fat": 00
    }
  ],
  "totalCalories": 000,
  "totalProtein": 00,
  "totalCarbs": 00,
  "totalFat": 00,
  "feedback": "Avaliação geral da refeição para emagrecimento (1-2 frases)",
  "tips": ["Dica 1 para reduzir calorias ou melhorar a refeição", "Dica 2", "Dica 3"],
  "isBalanced": true
}

Regras:
- Identifique TODOS os alimentos visíveis
- Estime porções realistas
- Se não conseguir identificar um alimento, coloque "Alimento não identificado"
- isBalanced = true se a refeição for equilibrada (proteína + carboidrato + vegetal)
- Valores nutricionais devem ser números inteiros
- Sempre informe que são estimativas no feedback`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      max_tokens: 1200,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: {
                url: base64Image,
                detail: 'high',
              },
            },
            {
              type: 'text',
              text: prompt,
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || `Erro da API OpenAI: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content ?? '';

  const clean = content.replace(/```json/gi, '').replace(/```/g, '').trim();

  try {
    return JSON.parse(clean) as AnalysisResult;
  } catch {
    throw new Error('A IA retornou um formato inesperado. Tente novamente.');
  }
}

// ── Initial meals ─────────────────────────────────────────────────────────────

const initialMeals: MealLog[] = [
  {
    id: 1,
    name: 'Café da Manhã',
    time: '07:30',
    imageUrl: '',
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
    imageUrl: '',
    calories: 720,
    protein: 52,
    carbs: 68,
    fat: 22,
    items: ['Frango grelhado 200g', 'Arroz integral', 'Salada'],
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function NutriIA() {
  const [meals, setMeals] = useState<MealLog[]>(initialMeals);
  const [scanState, setScanState] = useState<ScanState>('idle');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedItems, setSelectedItems] = useState<boolean[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const totalCals = meals.reduce((s, m) => s + m.calories, 0);
  const totalProt = meals.reduce((s, m) => s + m.protein, 0);
  const totalCarbs = meals.reduce((s, m) => s + m.carbs, 0);
  const totalFat = meals.reduce((s, m) => s + m.fat, 0);

  const calGoal = 2200;
  const protGoal = 156;
  const calPct = Math.min((totalCals / calGoal) * 100, 100);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setCapturedImage(result);
      setScanState('preview');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const openFilePicker = () => fileInputRef.current?.click();

  const handleAnalyze = async () => {
    if (!capturedImage) return;
    setScanState('scanning');
    setErrorMsg('');
    try {
      const result = await analyzeImageWithOpenAI(capturedImage);
      setAnalysis(result);
      setSelectedItems(result.foods.map(() => true));
      setScanState('result');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro desconhecido';
      setErrorMsg(msg);
      setScanState('error');
    }
  };

  const handleReset = () => {
    setScanState('idle');
    setCapturedImage(null);
    setAnalysis(null);
    setSelectedItems([]);
    setErrorMsg('');
  };

  const toggleItem = (i: number) => {
    setSelectedItems((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  };

  const handleAddMeal = () => {
    if (!analysis) return;
    const selected = analysis.foods.filter((_, i) => selectedItems[i]);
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
    const newMeal: MealLog = {
      id: Date.now(),
      name: 'Refeição Escaneada',
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      imageUrl: capturedImage ?? '',
      calories: totals.cal,
      protein: totals.prot,
      carbs: totals.carbs,
      fat: totals.fat,
      items: selected.map((f) => f.name),
    };
    setMeals((prev) => [...prev, newMeal]);
    handleReset();
    toast.success('Refeição adicionada ao diário!', { description: '+2 pontos por registrar alimentação' });
  };

  const selectedTotals = analysis
    ? analysis.foods
        .filter((_, i) => selectedItems[i])
        .reduce((acc, f) => ({ cal: acc.cal + f.calories, prot: acc.prot + f.protein }), { cal: 0, prot: 0 })
    : { cal: 0, prot: 0 };

  // Macro colors config
  const macroConfig = [
    { label: 'Prot', value: totalProt, color: 'oklch(0.65 0.20 25)', bg: 'oklch(0.65 0.20 25 / 0.15)', goal: protGoal },
    { label: 'Carb', value: totalCarbs, color: 'oklch(0.68 0.20 140)', bg: 'oklch(0.68 0.20 140 / 0.15)', goal: 220 },
    { label: 'Gord', value: totalFat, color: 'oklch(0.70 0.20 60)', bg: 'oklch(0.70 0.20 60 / 0.15)', goal: 70 },
  ];

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <MobileLayout>
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Header */}
      <div className="px-5 pt-5 pb-3 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-foreground">Nutrição IA</h1>
          <p className="text-muted-foreground text-xs font-medium mt-0.5">
            {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'short' })}
          </p>
        </div>
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{
            background: 'oklch(0.62 0.22 252 / 0.2)',
            border: '1.5px solid oklch(0.62 0.22 252 / 0.6)',
            boxShadow: '0 0 14px oklch(0.62 0.22 252 / 0.45)',
          }}
        >
          <Zap
            size={13}
            fill="currentColor"
            style={{ color: 'oklch(0.82 0.22 252)', filter: 'drop-shadow(0 0 5px oklch(0.72 0.22 252 / 0.9))' }}
          />
          <span
            className="text-xs font-black"
            style={{ color: 'oklch(0.95 0.18 252)', textShadow: '0 0 10px oklch(0.72 0.22 252 / 0.7)' }}
          >
            IA Ativa
          </span>
        </div>
      </div>

      {/* ===== IDLE STATE ===== */}
      {scanState === 'idle' && (
        <>
          {/* Calories ring card */}
          <div
            className="mx-5 rounded-3xl p-5"
            style={{
              background: 'oklch(0.62 0.22 252 / 0.08)',
              border: '1.5px solid oklch(0.62 0.22 252 / 0.25)',
            }}
          >
            <div className="flex items-center gap-4">
              {/* Circular progress */}
              <div className="relative w-22 h-22 flex-shrink-0" style={{ width: 88, height: 88 }}>
                <svg className="w-full h-full -rotate-90" viewBox="0 0 88 88">
                  <circle cx="44" cy="44" r="36" fill="none" stroke="oklch(0.62 0.22 252 / 0.15)" strokeWidth="8" />
                  <circle
                    cx="44" cy="44" r="36" fill="none"
                    stroke="oklch(0.62 0.22 252)"
                    strokeWidth="8"
                    strokeDasharray={`${(calPct / 100) * 226} 226`}
                    strokeLinecap="round"
                    style={{ filter: 'drop-shadow(0 0 6px oklch(0.62 0.22 252 / 0.7))' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span
                    className="font-black text-lg leading-none"
                    style={{ color: 'oklch(0.92 0.18 252)', textShadow: '0 0 10px oklch(0.62 0.22 252 / 0.5)' }}
                  >
                    {totalCals}
                  </span>
                  <span className="text-muted-foreground text-[9px] font-bold uppercase tracking-wide">kcal</span>
                </div>
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-xs font-semibold">Meta diária</span>
                  <span
                    className="text-xs font-black px-2 py-0.5 rounded-full"
                    style={{
                      background: 'oklch(0.62 0.22 252 / 0.15)',
                      color: 'oklch(0.85 0.18 252)',
                      border: '1px solid oklch(0.62 0.22 252 / 0.3)',
                    }}
                  >
                    {calGoal} kcal
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-xs font-semibold">Restante</span>
                  <span
                    className="text-xs font-black px-2 py-0.5 rounded-full"
                    style={{
                      background: 'oklch(0.68 0.20 140 / 0.15)',
                      color: 'oklch(0.75 0.20 140)',
                      border: '1px solid oklch(0.68 0.20 140 / 0.3)',
                    }}
                  >
                    {Math.max(calGoal - totalCals, 0)} kcal
                  </span>
                </div>

                {/* Macros mini */}
                <div className="pt-2 border-t border-border grid grid-cols-3 gap-1">
                  {macroConfig.map((m) => (
                    <div key={m.label} className="text-center rounded-xl py-1" style={{ background: m.bg }}>
                      <p className="text-sm font-black" style={{ color: m.color }}>{m.value}g</p>
                      <p className="text-muted-foreground text-[10px] font-semibold">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Protein bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                  <Beef size={12} style={{ color: 'oklch(0.65 0.20 25)' }} />
                  <span className="text-xs font-bold" style={{ color: 'oklch(0.65 0.20 25)' }}>Proteína do dia</span>
                </div>
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{
                    background: 'oklch(0.65 0.20 25 / 0.15)',
                    color: 'oklch(0.75 0.18 25)',
                    border: '1px solid oklch(0.65 0.20 25 / 0.3)',
                  }}
                >
                  {totalProt}g / {protGoal}g
                </span>
              </div>
              <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'oklch(0.65 0.20 25 / 0.15)' }}>
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.min((totalProt / protGoal) * 100, 100)}%`,
                    background: 'oklch(0.65 0.20 25)',
                    boxShadow: '0 0 8px oklch(0.65 0.20 25 / 0.6)',
                  }}
                />
              </div>
              {totalProt >= protGoal * 0.9 && (
                <div
                  className="mt-2 flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
                  style={{
                    background: 'oklch(0.62 0.22 252 / 0.1)',
                    border: '1px solid oklch(0.62 0.22 252 / 0.3)',
                  }}
                >
                  <CheckCircle2 size={13} style={{ color: 'oklch(0.72 0.20 140)' }} />
                  <span className="text-xs font-bold" style={{ color: 'oklch(0.72 0.20 140)' }}>
                    Meta de proteína atingida! +5 pts
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Camera button */}
          <div className="mx-5 mt-4">
            <button
              onClick={openFilePicker}
              className="w-full rounded-3xl p-6 flex flex-col items-center gap-3 active:scale-95 transition-transform"
              style={{
                background: 'oklch(0.62 0.22 252 / 0.06)',
                border: '2px dashed oklch(0.62 0.22 252 / 0.5)',
                boxShadow: '0 0 20px oklch(0.62 0.22 252 / 0.1)',
              }}
            >
              <div
                className="w-18 h-18 rounded-2xl flex items-center justify-center relative"
                style={{
                  width: 72, height: 72,
                  background: 'oklch(0.62 0.22 252 / 0.15)',
                  border: '1.5px solid oklch(0.62 0.22 252 / 0.4)',
                  boxShadow: '0 0 18px oklch(0.62 0.22 252 / 0.3)',
                }}
              >
                <Camera
                  size={30}
                  style={{ color: 'oklch(0.80 0.22 252)', filter: 'drop-shadow(0 0 6px oklch(0.62 0.22 252 / 0.7))' }}
                />
                <div
                  className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full flex items-center justify-center"
                  style={{
                    background: 'oklch(0.62 0.22 252)',
                    boxShadow: '0 0 10px oklch(0.62 0.22 252 / 0.7)',
                  }}
                >
                  <Zap size={11} className="text-white" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-foreground font-black text-base">Fotografar Refeição</p>
                <p className="text-muted-foreground text-xs mt-1">
                  A IA identifica alimentos e calcula calorias e macros automaticamente
                </p>
              </div>
              <div
                className="flex items-center gap-2 px-5 py-2.5 rounded-full"
                style={{
                  background: 'oklch(0.62 0.22 252)',
                  boxShadow: '0 0 16px oklch(0.62 0.22 252 / 0.6)',
                }}
              >
                <Scan size={14} className="text-white" />
                <span className="text-white text-sm font-black">Analisar com IA</span>
              </div>
            </button>
          </div>

          {/* Meals list */}
          <div className="px-5 mt-5 mb-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-black text-foreground">Refeições de Hoje</h3>
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-full"
                style={{
                  background: 'oklch(0.62 0.22 252 / 0.12)',
                  color: 'oklch(0.80 0.20 252)',
                  border: '1px solid oklch(0.62 0.22 252 / 0.25)',
                }}
              >
                {meals.length} registradas
              </span>
            </div>
            <div className="space-y-2.5">
              {meals.map((meal) => (
                <div
                  key={meal.id}
                  className="rounded-2xl p-4"
                  style={{
                    background: 'oklch(0.62 0.22 252 / 0.05)',
                    border: '1px solid oklch(0.62 0.22 252 / 0.18)',
                  }}
                >
                  <div className="flex items-start gap-3">
                    {meal.imageUrl ? (
                      <img src={meal.imageUrl} alt="" className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                    ) : (
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: 'oklch(0.62 0.22 252 / 0.12)', border: '1px solid oklch(0.62 0.22 252 / 0.2)' }}
                      >
                        <UtensilsCrossed size={18} style={{ color: 'oklch(0.72 0.18 252)' }} />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-foreground font-bold text-sm">{meal.name}</p>
                        <div
                          className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                          style={{
                            background: 'oklch(0.60 0.22 30 / 0.15)',
                            border: '1px solid oklch(0.60 0.22 30 / 0.3)',
                          }}
                        >
                          <Flame size={11} style={{ color: 'oklch(0.72 0.22 30)' }} />
                          <span className="font-black text-xs" style={{ color: 'oklch(0.78 0.20 30)' }}>
                            {meal.calories} kcal
                          </span>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-xs mt-0.5">{meal.time}</p>
                      <p className="text-muted-foreground text-xs mt-1 truncate">{meal.items.join(' · ')}</p>
                      <div className="flex gap-2 mt-2">
                        <span
                          className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold"
                          style={{ background: 'oklch(0.65 0.20 25 / 0.15)', color: 'oklch(0.72 0.18 25)', border: '1px solid oklch(0.65 0.20 25 / 0.3)' }}
                        >
                          <Beef size={9} /> {meal.protein}g P
                        </span>
                        <span
                          className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold"
                          style={{ background: 'oklch(0.68 0.20 140 / 0.15)', color: 'oklch(0.72 0.18 140)', border: '1px solid oklch(0.68 0.20 140 / 0.3)' }}
                        >
                          <Wheat size={9} /> {meal.carbs}g C
                        </span>
                        <span
                          className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold"
                          style={{ background: 'oklch(0.70 0.20 60 / 0.15)', color: 'oklch(0.74 0.18 60)', border: '1px solid oklch(0.70 0.20 60 / 0.3)' }}
                        >
                          <Droplets size={9} /> {meal.fat}g G
                        </span>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-muted-foreground mt-1 flex-shrink-0" />
                  </div>
                </div>
              ))}
              <button
                onClick={openFilePicker}
                className="w-full h-12 rounded-2xl flex items-center justify-center gap-2 text-sm font-bold transition-opacity active:opacity-70"
                style={{
                  border: '1.5px dashed oklch(0.62 0.22 252 / 0.4)',
                  color: 'oklch(0.72 0.18 252)',
                  background: 'oklch(0.62 0.22 252 / 0.05)',
                }}
              >
                <Plus size={16} /> Adicionar refeição
              </button>
            </div>
          </div>

          {/* AI tip */}
          <div
            className="mx-5 mb-6 rounded-2xl p-4 flex items-start gap-3"
            style={{
              background: 'oklch(0.70 0.20 60 / 0.08)',
              border: '1px solid oklch(0.70 0.20 60 / 0.25)',
            }}
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: 'oklch(0.70 0.20 60 / 0.2)',
                border: '1px solid oklch(0.70 0.20 60 / 0.35)',
              }}
            >
              <TrendingUp size={18} style={{ color: 'oklch(0.78 0.20 60)', filter: 'drop-shadow(0 0 4px oklch(0.70 0.20 60 / 0.6))' }} />
            </div>
            <div>
              <p className="font-bold text-sm" style={{ color: 'oklch(0.85 0.18 60)' }}>Dica da IA</p>
              <p className="text-muted-foreground text-xs mt-0.5">
                Você está com déficit de{' '}
                <span className="font-bold" style={{ color: 'oklch(0.78 0.18 60)' }}>
                  {Math.max(protGoal - totalProt, 0)}g de proteína
                </span>. Adicione um lanche proteico à tarde para bater a meta!
              </p>
            </div>
          </div>
        </>
      )}

      {/* ===== PREVIEW STATE ===== */}
      {scanState === 'preview' && capturedImage && (
        <div className="mx-5 mt-2 mb-6">
          <div className="relative rounded-3xl overflow-hidden" style={{ height: '280px', border: '1.5px solid oklch(0.62 0.22 252 / 0.4)' }}>
            <img src={capturedImage} alt="Refeição" className="w-full h-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="rounded-2xl w-52 h-52 opacity-80"
                style={{ border: '2px solid oklch(0.80 0.22 252)', boxShadow: '0 0 20px oklch(0.62 0.22 252 / 0.4) inset' }}
              />
            </div>
            <div className="absolute top-4 left-4 w-7 h-7 border-t-2 border-l-2 rounded-tl-xl" style={{ borderColor: 'oklch(0.80 0.22 252)' }} />
            <div className="absolute top-4 right-4 w-7 h-7 border-t-2 border-r-2 rounded-tr-xl" style={{ borderColor: 'oklch(0.80 0.22 252)' }} />
            <div className="absolute bottom-4 left-4 w-7 h-7 border-b-2 border-l-2 rounded-bl-xl" style={{ borderColor: 'oklch(0.80 0.22 252)' }} />
            <div className="absolute bottom-4 right-4 w-7 h-7 border-b-2 border-r-2 rounded-br-xl" style={{ borderColor: 'oklch(0.80 0.22 252)' }} />
            <button
              onClick={handleReset}
              className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: 'oklch(0.15 0 0 / 0.7)', border: '1px solid oklch(1 0 0 / 0.2)' }}
            >
              <X size={16} className="text-white" />
            </button>
          </div>

          <div
            className="mt-4 rounded-2xl p-4 flex items-center gap-3"
            style={{ background: 'oklch(0.62 0.22 252 / 0.08)', border: '1px solid oklch(0.62 0.22 252 / 0.25)' }}
          >
            <ImagePlus size={18} style={{ color: 'oklch(0.72 0.20 252)', flexShrink: 0 }} />
            <p className="text-muted-foreground text-sm flex-1">
              Foto pronta! Clique em <span className="font-black" style={{ color: 'oklch(0.85 0.18 252)' }}>Analisar com IA</span> para identificar os alimentos.
            </p>
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={openFilePicker}
              className="flex-1 flex items-center justify-center gap-2 font-bold text-foreground text-sm bg-secondary rounded-2xl"
              style={{ height: '52px' }}
            >
              <RotateCcw size={16} /> Nova foto
            </button>
            <button
              onClick={handleAnalyze}
              className="flex-1 flex items-center justify-center gap-2 font-bold text-white text-sm rounded-2xl"
              style={{
                height: '52px',
                background: 'oklch(0.62 0.22 252)',
                boxShadow: '0 0 18px oklch(0.62 0.22 252 / 0.5)',
              }}
            >
              <Scan size={16} /> Analisar com IA
            </button>
          </div>
        </div>
      )}

      {/* ===== SCANNING STATE ===== */}
      {scanState === 'scanning' && capturedImage && (
        <div className="mx-5 mt-2 mb-6">
          <div
            className="relative rounded-3xl overflow-hidden"
            style={{ height: '280px', border: '1.5px solid oklch(0.62 0.22 252 / 0.5)' }}
          >
            <img src={capturedImage} alt="" className="w-full h-full object-cover opacity-40" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center animate-pulse"
                style={{
                  background: 'oklch(0.15 0 0 / 0.85)',
                  border: '2px solid oklch(0.62 0.22 252)',
                  boxShadow: '0 0 20px oklch(0.62 0.22 252 / 0.6)',
                }}
              >
                <Scan size={24} style={{ color: 'oklch(0.80 0.22 252)' }} />
              </div>
              <div
                className="rounded-2xl px-5 py-4 text-center mx-8"
                style={{ background: 'oklch(0.12 0 0 / 0.9)', border: '1px solid oklch(0.62 0.22 252 / 0.3)' }}
              >
                <p className="text-white font-black text-sm">Analisando com GPT-4o...</p>
                <p className="text-muted-foreground text-xs mt-1">Identificando alimentos e calculando nutrientes</p>
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-16 rounded-2xl animate-pulse"
                style={{ background: 'oklch(0.62 0.22 252 / 0.08)', opacity: 1 - i * 0.2 }}
              />
            ))}
          </div>
        </div>
      )}

      {/* ===== ERROR STATE ===== */}
      {scanState === 'error' && (
        <div className="mx-5 mt-2 mb-6">
          <div className="bg-card border border-border rounded-3xl p-6 flex flex-col items-center gap-4 text-center">
            <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center">
              <AlertCircle size={26} className="text-muted-foreground" />
            </div>
            <div>
              <p className="text-foreground font-black text-base">Ops! Algo deu errado</p>
              <p className="text-muted-foreground text-xs mt-2 leading-relaxed">{errorMsg}</p>
            </div>
            <button
              onClick={handleReset}
              className="w-full rounded-2xl flex items-center justify-center gap-2 font-bold text-white text-sm"
              style={{ height: '52px', background: 'oklch(0.62 0.22 252)', boxShadow: '0 0 14px oklch(0.62 0.22 252 / 0.4)' }}
            >
              <RotateCcw size={16} /> Tentar novamente
            </button>
          </div>
        </div>
      )}

      {/* ===== RESULT STATE ===== */}
      {scanState === 'result' && analysis && (
        <div className="mx-5 mt-2 mb-6 space-y-4">
          {/* Header result */}
          <div
            className="flex items-center gap-3 rounded-2xl p-3"
            style={{ background: 'oklch(0.68 0.20 140 / 0.1)', border: '1.5px solid oklch(0.68 0.20 140 / 0.35)' }}
          >
            {capturedImage && (
              <img src={capturedImage} alt="" className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
            )}
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <CheckCircle2 size={15} style={{ color: 'oklch(0.68 0.20 140)' }} />
                <p className="font-black text-sm" style={{ color: 'oklch(0.85 0.16 140)' }}>
                  IA identificou {analysis.foods.length} alimento{analysis.foods.length !== 1 ? 's' : ''}!
                </p>
              </div>
              <p className="text-muted-foreground text-xs">Selecione os que deseja adicionar</p>
            </div>
          </div>

          {/* Totals bar */}
          <div
            className="rounded-2xl px-4 py-3 grid grid-cols-4 gap-2"
            style={{ background: 'oklch(0.62 0.22 252 / 0.08)', border: '1px solid oklch(0.62 0.22 252 / 0.2)' }}
          >
            {[
              { label: 'kcal', value: selectedTotals.cal, color: 'oklch(0.82 0.20 252)' },
              { label: 'Prot', value: `${selectedTotals.prot}g`, color: 'oklch(0.72 0.18 25)' },
              { label: 'Carb', value: `${analysis.foods.filter((_, i) => selectedItems[i]).reduce((a, f) => a + f.carbs, 0)}g`, color: 'oklch(0.72 0.18 140)' },
              { label: 'Gord', value: `${analysis.foods.filter((_, i) => selectedItems[i]).reduce((a, f) => a + f.fat, 0)}g`, color: 'oklch(0.74 0.18 60)' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <p className="text-sm font-black" style={{ color: item.color }}>{item.value}</p>
                <p className="text-muted-foreground text-[10px] font-semibold uppercase">{item.label}</p>
              </div>
            ))}
          </div>

          {/* Food items */}
          <div>
            <p className="text-xs font-bold text-muted-foreground mb-2 uppercase tracking-wider">Alimentos detectados</p>
            <div className="space-y-2">
              {analysis.foods.map((food, i) => (
                <button
                  key={i}
                  onClick={() => toggleItem(i)}
                  className="w-full flex items-center gap-3 p-3.5 rounded-2xl transition-all text-left"
                  style={selectedItems[i] ? {
                    background: 'oklch(0.62 0.22 252 / 0.08)',
                    border: '1.5px solid oklch(0.62 0.22 252 / 0.4)',
                  } : {
                    background: 'oklch(0.15 0 0 / 0.2)',
                    border: '1px solid oklch(1 0 0 / 0.05)',
                    opacity: 0.5,
                  }}
                >
                  <div
                    className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all"
                    style={selectedItems[i] ? {
                      background: 'oklch(0.62 0.22 252)',
                      borderColor: 'oklch(0.62 0.22 252)',
                      boxShadow: '0 0 8px oklch(0.62 0.22 252 / 0.5)',
                    } : {
                      background: 'transparent',
                      borderColor: 'oklch(0.5 0 0)',
                    }}
                  >
                    {selectedItems[i] && <CheckCircle2 size={11} className="text-white" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-foreground font-bold text-sm">{food.name}</p>
                      <div
                        className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                        style={{ background: 'oklch(0.60 0.22 30 / 0.15)', border: '1px solid oklch(0.60 0.22 30 / 0.3)' }}
                      >
                        <Flame size={10} style={{ color: 'oklch(0.72 0.22 30)' }} />
                        <span className="font-black text-xs" style={{ color: 'oklch(0.78 0.20 30)' }}>{food.calories}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                      <span className="text-muted-foreground text-xs">{food.portion}</span>
                      <span
                        className="text-xs font-bold px-1.5 py-0.5 rounded-full"
                        style={{ background: 'oklch(0.65 0.20 25 / 0.15)', color: 'oklch(0.72 0.18 25)' }}
                      >
                        {food.protein}g P
                      </span>
                      <span
                        className="text-xs font-bold px-1.5 py-0.5 rounded-full"
                        style={{ background: 'oklch(0.68 0.20 140 / 0.15)', color: 'oklch(0.72 0.18 140)' }}
                      >
                        {food.carbs}g C
                      </span>
                      <span
                        className="text-xs font-bold px-1.5 py-0.5 rounded-full"
                        style={{ background: 'oklch(0.70 0.20 60 / 0.15)', color: 'oklch(0.74 0.18 60)' }}
                      >
                        {food.fat}g G
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Feedback card */}
          <div
            className="rounded-2xl p-4"
            style={analysis.isBalanced ? {
              background: 'oklch(0.68 0.20 140 / 0.08)',
              border: '1px solid oklch(0.68 0.20 140 / 0.3)',
            } : {
              background: 'oklch(0.70 0.20 60 / 0.08)',
              border: '1px solid oklch(0.70 0.20 60 / 0.3)',
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              {analysis.isBalanced
                ? <CheckCircle2 size={16} style={{ color: 'oklch(0.72 0.20 140)' }} />
                : <AlertCircle size={16} style={{ color: 'oklch(0.74 0.18 60)' }} />
              }
              <p className="font-bold text-sm" style={{ color: analysis.isBalanced ? 'oklch(0.78 0.18 140)' : 'oklch(0.80 0.18 60)' }}>
                {analysis.isBalanced ? 'Refeição equilibrada!' : 'Pode melhorar'}
              </p>
            </div>
            <p className="text-muted-foreground text-xs leading-relaxed">{analysis.feedback}</p>
          </div>

          {/* Tips */}
          {analysis.tips.length > 0 && (
            <div
              className="rounded-2xl p-4"
              style={{ background: 'oklch(0.62 0.22 252 / 0.06)', border: '1px solid oklch(0.62 0.22 252 / 0.2)' }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb size={15} style={{ color: 'oklch(0.72 0.20 60)', filter: 'drop-shadow(0 0 4px oklch(0.70 0.20 60 / 0.5))' }} />
                <p className="font-bold text-sm" style={{ color: 'oklch(0.85 0.16 60)' }}>Dicas para emagrecer</p>
              </div>
              <div className="space-y-2">
                {analysis.tips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <div
                      className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                      style={{ background: 'oklch(0.62 0.22 252)', boxShadow: '0 0 4px oklch(0.62 0.22 252 / 0.6)' }}
                    />
                    <p className="text-muted-foreground text-xs leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Disclaimer */}
          <div className="flex items-start gap-2 px-1">
            <AlertCircle size={13} className="text-muted-foreground mt-0.5 flex-shrink-0" />
            <p className="text-muted-foreground text-xs leading-relaxed">
              Os valores são estimativas e podem variar conforme o preparo, marca e tamanho real das porções.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="bg-secondary rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ height: '52px', width: '52px' }}
            >
              <RotateCcw size={18} className="text-muted-foreground" />
            </button>
            <button
              onClick={handleAddMeal}
              className="flex-1 rounded-2xl flex items-center justify-center gap-2 font-bold text-white text-sm"
              style={{
                height: '52px',
                background: 'oklch(0.62 0.22 252)',
                boxShadow: '0 0 20px oklch(0.62 0.22 252 / 0.5)',
              }}
            >
              <Plus size={18} /> Adicionar ao Diário
            </button>
          </div>

          <p className="text-center text-muted-foreground text-xs">
            Ganhe{' '}
            <span
              className="font-black"
              style={{ color: 'oklch(0.80 0.20 252)', textShadow: '0 0 6px oklch(0.62 0.22 252 / 0.4)' }}
            >
              +2 pontos
            </span>{' '}
            ao registrar cada refeição
          </p>
        </div>
      )}
    </MobileLayout>
  );
}
