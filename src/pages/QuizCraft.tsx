import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  ChevronLeft,
  Check,
  Star,
  Zap,
  Trophy,
  Flame,
  Target,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import { questions, testimonials, calculateResult, type QuizResult } from '@/lib/quiz-data';

type Answers = Record<string, string | number>;

// ── Body shape SVG figures ────────────────────────────────────────────────────
function BodyFigure({ type, gender = 'male', selected }: { type: string; gender?: string; selected: boolean }) {
  const color = selected ? 'oklch(0.72 0.22 252)' : 'oklch(0.45 0.02 264)';
  const isFemale = gender === 'female';

  const shapes: Record<string, { head: string; body: string; waist: string; hips: string }> = {
    slim: {
      head: '50 12 10',
      body: isFemale ? 'M42,22 Q50,26 58,22 L60,55 Q50,58 40,55 Z' : 'M42,22 Q50,26 58,22 L59,55 Q50,57 41,55 Z',
      waist: isFemale ? 'M43,42 Q50,44 57,42' : 'M44,42 Q50,43 56,42',
      hips: isFemale ? 'M41,55 Q50,62 59,55 L57,75 Q50,77 43,75 Z' : 'M41,55 Q50,60 59,55 L58,75 Q50,76 42,75 Z',
    },
    average: {
      head: '50 12 10',
      body: isFemale ? 'M40,22 Q50,27 60,22 L63,55 Q50,60 37,55 Z' : 'M40,22 Q50,27 60,22 L62,55 Q50,58 38,55 Z',
      waist: isFemale ? 'M41,42 Q50,46 59,42' : 'M42,42 Q50,44 58,42',
      hips: isFemale ? 'M39,55 Q50,64 61,55 L58,75 Q50,78 42,75 Z' : 'M39,55 Q50,62 61,55 L59,75 Q50,77 41,75 Z',
    },
    chubby: {
      head: '50 12 11',
      body: isFemale ? 'M37,22 Q50,29 63,22 L67,55 Q50,62 33,55 Z' : 'M37,22 Q50,29 63,22 L66,55 Q50,60 34,55 Z',
      waist: isFemale ? 'M38,42 Q50,48 62,42' : 'M39,42 Q50,46 61,42',
      hips: isFemale ? 'M35,55 Q50,67 65,55 L62,75 Q50,79 38,75 Z' : 'M35,55 Q50,65 65,55 L62,75 Q50,78 38,75 Z',
    },
    obese: {
      head: '50 12 12',
      body: isFemale ? 'M34,22 Q50,31 66,22 L72,55 Q50,65 28,55 Z' : 'M34,22 Q50,31 66,22 L71,55 Q50,63 29,55 Z',
      waist: isFemale ? 'M35,40 Q50,50 65,40' : 'M36,40 Q50,48 64,40',
      hips: isFemale ? 'M30,55 Q50,70 70,55 L66,75 Q50,81 34,75 Z' : 'M30,55 Q50,68 70,55 L66,75 Q50,80 34,75 Z',
    },
    athletic: {
      head: '50 12 10',
      body: 'M40,22 Q50,28 60,22 L61,55 Q50,57 39,55 Z',
      waist: 'M43,42 Q50,44 57,42',
      hips: 'M40,55 Q50,62 60,55 L58,75 Q50,76 42,75 Z',
    },
    muscular: {
      head: '50 12 10',
      body: 'M38,22 Q50,30 62,22 L64,55 Q50,58 36,55 Z',
      waist: 'M42,42 Q50,45 58,42',
      hips: 'M38,55 Q50,61 62,55 L60,75 Q50,77 40,75 Z',
    },
  };

  const shape = shapes[type] || shapes['average'];

  return (
    <svg viewBox="0 0 100 88" width="64" height="64" fill="none">
      <circle cx="50" cy="12" r="10" fill={color} opacity="0.9" />
      <path d={shape.body} fill={color} opacity="0.8" />
      <path d={shape.hips} fill={color} opacity="0.7" />
    </svg>
  );
}

// ── Gender figure ─────────────────────────────────────────────────────────────
function GenderFigure({ gender, selected }: { gender: string; selected: boolean }) {
  const color = selected ? 'oklch(0.97 0 0)' : 'oklch(0.50 0.02 264)';
  if (gender === 'female') {
    return (
      <svg viewBox="0 0 100 130" width="72" height="90" fill="none">
        <circle cx="50" cy="18" r="14" fill={color} />
        <path d="M36,32 Q50,42 64,32 L68,72 Q58,80 50,80 Q42,80 32,72 Z" fill={color} opacity="0.9" />
        <path d="M50,80 L44,115 M50,80 L56,115" stroke={color} strokeWidth="7" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 130" width="72" height="90" fill="none">
      <circle cx="50" cy="18" r="14" fill={color} />
      <path d="M36,32 Q50,40 64,32 L66,72 Q56,76 50,76 Q44,76 34,72 Z" fill={color} opacity="0.9" />
      <path d="M50,76 L44,115 M50,76 L56,115" stroke={color} strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

// ── Scroll Picker ─────────────────────────────────────────────────────────────
function ScrollPicker({
  min, max, step = 1, unit, value, onChange,
}: {
  min: number; max: number; step?: number; unit: string; value: number; onChange: (v: number) => void;
}) {
  const itemH = 52;
  const visible = 5;
  const values: number[] = [];
  for (let v = min; v <= max; v += step) values.push(v);

  const idx = values.indexOf(value);
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToIdx = (i: number) => {
    const el = containerRef.current;
    if (!el) return;
    el.scrollTop = i * itemH;
  };

  useEffect(() => { scrollToIdx(idx >= 0 ? idx : 0); }, []);

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el) return;
    const i = Math.round(el.scrollTop / itemH);
    const clamped = Math.max(0, Math.min(values.length - 1, i));
    if (values[clamped] !== value) onChange(values[clamped]);
  };

  const bump = (dir: number) => {
    const newIdx = Math.max(0, Math.min(values.length - 1, idx + dir));
    onChange(values[newIdx]);
    scrollToIdx(newIdx);
  };

  return (
    <div className="flex flex-col items-center gap-2 w-full">
      {/* Up button */}
      <button
        onClick={() => bump(-1)}
        className="flex items-center justify-center rounded-full w-10 h-10 transition-all active:scale-90"
        style={{ background: 'oklch(0.62 0.22 252 / 0.12)', border: '1px solid oklch(0.62 0.22 252 / 0.3)' }}
      >
        <ChevronUp size={20} style={{ color: 'oklch(0.72 0.22 252)' }} />
      </button>

      {/* Drum roll container */}
      <div className="relative w-52" style={{ height: itemH * visible }}>
        {/* Overlay fade top */}
        <div
          className="absolute top-0 left-0 right-0 z-10 pointer-events-none"
          style={{
            height: itemH * 2,
            background: 'linear-gradient(oklch(0.07 0.008 264), transparent)',
          }}
        />
        {/* Overlay fade bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
          style={{
            height: itemH * 2,
            background: 'linear-gradient(transparent, oklch(0.07 0.008 264))',
          }}
        />

        {/* Center highlight */}
        <div
          className="absolute left-0 right-0 z-10 pointer-events-none rounded-2xl"
          style={{
            top: itemH * 2,
            height: itemH,
            background: 'oklch(0.62 0.22 252 / 0.1)',
            border: '1px solid oklch(0.62 0.22 252 / 0.4)',
            boxShadow: '0 0 12px oklch(0.62 0.22 252 / 0.15)',
          }}
        />

        {/* Scrollable list */}
        <div
          ref={containerRef}
          onScroll={handleScroll}
          className="absolute inset-0 overflow-y-scroll"
          style={{ scrollSnapType: 'y mandatory', scrollbarWidth: 'none' }}
        >
          {/* Padding top/bottom so center item aligns */}
          <div style={{ height: itemH * 2 }} />
          {values.map((v) => (
            <div
              key={v}
              onClick={() => { onChange(v); scrollToIdx(values.indexOf(v)); }}
              className="flex items-center justify-center cursor-pointer"
              style={{
                height: itemH,
                scrollSnapAlign: 'center',
              }}
            >
              <span
                className="font-black text-2xl transition-all"
                style={{
                  color: v === value ? 'oklch(0.72 0.22 252)' : 'oklch(0.40 0.02 264)',
                  textShadow: v === value ? '0 0 12px oklch(0.72 0.22 252 / 0.5)' : 'none',
                  fontSize: v === value ? '28px' : '22px',
                }}
              >
                {v}{unit && <span className="text-sm ml-1 font-semibold">{unit}</span>}
              </span>
            </div>
          ))}
          <div style={{ height: itemH * 2 }} />
        </div>
      </div>

      {/* Down button */}
      <button
        onClick={() => bump(1)}
        className="flex items-center justify-center rounded-full w-10 h-10 transition-all active:scale-90"
        style={{ background: 'oklch(0.62 0.22 252 / 0.12)', border: '1px solid oklch(0.62 0.22 252 / 0.3)' }}
      >
        <ChevronDown size={20} style={{ color: 'oklch(0.72 0.22 252)' }} />
      </button>
    </div>
  );
}

// ── Result screen ─────────────────────────────────────────────────────────────
function ResultScreen({ result, answers, onContinue }: { result: QuizResult; answers: Answers; onContinue: () => void }) {
  const [testimIdx, setTestimIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTestimIdx(i => (i + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  const testim = testimonials[testimIdx];
  const weightDiff = ((answers['current_weight'] as number) || 0) - ((answers['target_weight'] as number) || 0);

  return (
    <div
      className="flex flex-col min-h-screen w-full overflow-y-auto"
      style={{ background: 'oklch(0.07 0.008 264)' }}
    >
      {/* Grid bg */}
      <div
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(oklch(0.62 0.22 252) 1px, transparent 1px), linear-gradient(90deg, oklch(0.62 0.22 252) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 px-5 pt-10 pb-16 flex flex-col gap-6">
        {/* Trophy */}
        <div className="flex flex-col items-center text-center gap-4">
          <div className="relative">
            <div
              className="absolute -inset-6 rounded-full pointer-events-none"
              style={{
                background: 'oklch(0.62 0.22 252 / 0.07)',
                boxShadow: '0 0 40px oklch(0.62 0.22 252 / 0.2)',
                filter: 'blur(12px)',
              }}
            />
            <div
              className="relative flex items-center justify-center rounded-3xl"
              style={{ width: '88px', height: '88px', background: 'oklch(0.13 0.013 264)', border: '1px solid oklch(0.62 0.22 252 / 0.4)' }}
            >
              <Trophy size={44} style={{ color: 'oklch(0.78 0.18 75)', filter: 'drop-shadow(0 0 8px oklch(0.78 0.18 75 / 0.6))' }} />
            </div>
          </div>
          <div>
            <p className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: 'oklch(0.72 0.24 298)' }}>
              Seu plano está pronto
            </p>
            <h1 className="text-2xl font-black text-foreground">{result.title}</h1>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Peso Atual', value: `${answers['current_weight'] || '—'} kg`, color: 'oklch(0.72 0.22 252)' },
            { label: 'Meta', value: `${answers['target_weight'] || '—'} kg`, color: 'oklch(0.72 0.24 298)' },
            { label: 'A Perder', value: weightDiff > 0 ? `${weightDiff} kg` : '—', color: 'oklch(0.78 0.18 75)' },
          ].map(s => (
            <div key={s.label} className="rounded-2xl p-3 text-center" style={{ background: 'oklch(0.11 0.012 264)', border: `1px solid ${s.color.replace(')', ' / 0.2)')}` }}>
              <p className="text-xs text-muted-foreground mb-1 font-medium">{s.label}</p>
              <p className="font-black text-lg" style={{ color: s.color }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* BMR */}
        {result.bmr && (
          <div
            className="flex items-center gap-3 rounded-2xl p-4"
            style={{ background: 'oklch(0.62 0.22 252 / 0.08)', border: '1px solid oklch(0.62 0.22 252 / 0.25)' }}
          >
            <Flame size={22} style={{ color: 'oklch(0.72 0.22 40)', filter: 'drop-shadow(0 0 4px oklch(0.72 0.22 40 / 0.6))' }} />
            <div>
              <p className="text-xs text-muted-foreground font-medium">Meta calórica diária estimada</p>
              <p className="font-black text-lg" style={{ color: 'oklch(0.72 0.22 252)' }}>{result.bmr}</p>
            </div>
          </div>
        )}

        {/* Plan */}
        <div className="rounded-2xl p-4 space-y-3" style={{ background: 'oklch(0.11 0.012 264)', border: '1px solid oklch(0.42 0.22 298 / 0.2)' }}>
          <p className="font-black text-sm text-foreground mb-2">Seu plano de 12 semanas</p>
          {result.plan.map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <div
                className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black mt-0.5"
                style={{ background: 'oklch(0.62 0.22 252)', color: 'oklch(0.97 0 0)' }}
              >
                {i + 1}
              </div>
              <p className="text-sm text-foreground font-medium leading-snug">{item}</p>
            </div>
          ))}
        </div>

        {/* Recommendation */}
        <div
          className="rounded-2xl p-4"
          style={{ background: 'oklch(0.11 0.012 264)', border: '1px solid oklch(0.78 0.18 75 / 0.2)' }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Zap size={16} fill="currentColor" style={{ color: 'oklch(0.78 0.18 75)' }} />
            <p className="font-black text-sm text-foreground">Recomendação da IA</p>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{result.recommendation}</p>
        </div>

        {/* Testimonial */}
        <div
          key={testimIdx}
          className="rounded-2xl p-4 animate-in fade-in duration-500"
          style={{ background: 'oklch(0.11 0.012 264)', border: '1px solid oklch(0.20 0.018 264)' }}
        >
          <div className="flex items-center gap-3 mb-3">
            <img
              src={testim.image}
              alt={testim.name}
              className="w-12 h-12 rounded-2xl object-cover"
              style={{ border: '1px solid oklch(0.62 0.22 252 / 0.3)' }}
            />
            <div>
              <p className="font-black text-sm text-foreground">{testim.name}, {testim.age} anos</p>
              <p className="text-xs font-bold" style={{ color: 'oklch(0.72 0.22 252)' }}>{testim.result}</p>
              <div className="flex gap-0.5 mt-0.5">
                {Array.from({ length: testim.rating }).map((_, i) => (
                  <Star key={i} size={10} fill="oklch(0.78 0.18 75)" style={{ color: 'oklch(0.78 0.18 75)' }} />
                ))}
              </div>
            </div>
          </div>
          <p className="text-xs text-muted-foreground italic leading-relaxed">"{testim.text}"</p>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-1.5">
          {testimonials.map((_, i) => (
            <div
              key={i}
              className="rounded-full transition-all"
              style={{
                width: i === testimIdx ? '20px' : '6px',
                height: '6px',
                background: i === testimIdx ? 'oklch(0.62 0.22 252)' : 'oklch(0.20 0.018 264)',
              }}
            />
          ))}
        </div>

        {/* XP Badge */}
        <div
          className="flex items-center justify-center gap-2 py-3 rounded-full"
          style={{ background: 'oklch(0.62 0.22 252 / 0.1)', border: '1px solid oklch(0.62 0.22 252 / 0.3)' }}
        >
          <Zap size={16} fill="currentColor" style={{ color: 'oklch(0.72 0.22 252)', filter: 'drop-shadow(0 0 4px oklch(0.72 0.22 252 / 0.8))' }} />
          <span className="font-black text-sm" style={{ color: 'oklch(0.72 0.22 252)' }}>
            +50 XP de boas-vindas desbloqueado!
          </span>
        </div>

        {/* CTA */}
        <button
          onClick={onContinue}
          className="w-full h-14 text-base font-black rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95"
          style={{
            background: 'oklch(0.62 0.22 252)',
            color: 'oklch(0.97 0 0)',
            boxShadow: '0 0 20px oklch(0.62 0.22 252 / 0.4), 0 4px 16px oklch(0.62 0.22 252 / 0.25)',
          }}
        >
          <Zap size={18} fill="currentColor" />
          Começar agora no Nexora
        </button>
      </div>
    </div>
  );
}

// ── Main QuizCraft page ───────────────────────────────────────────────────────
export default function QuizCraft() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [selected, setSelected] = useState<string | number | null>(null);
  const [result, setResult] = useState<QuizResult | null>(null);

  const question = questions[currentStep];
  const progress = ((currentStep) / questions.length) * 100;
  const isScrollPicker = question.type === 'scroll-picker';
  const defaultPickerVal = isScrollPicker ? Math.round(((question.min! + question.max!) / 2)) : 0;

  // For scroll-picker: use already-answered value or default
  const pickerValue = isScrollPicker
    ? (selected !== null ? (selected as number) : (answers[question.id] as number ?? defaultPickerVal))
    : 0;

  const canProceed = isScrollPicker || selected !== null;

  const handleNext = () => {
    if (!canProceed) return;
    const ans = isScrollPicker ? pickerValue : (selected as string);
    const newAnswers = { ...answers, [question.id]: ans };
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
      setSelected(null);
    } else {
      setResult(calculateResult(newAnswers));
    }
  };

  const handleBack = () => {
    if (currentStep === 0) { navigate('/onboarding'); return; }
    setCurrentStep(currentStep - 1);
    setSelected(answers[questions[currentStep - 1].id] ?? null);
  };

  if (result) {
    return <ResultScreen result={result} answers={answers} onContinue={() => navigate('/login')} />;
  }

  return (
    <div
      className="flex flex-col min-h-screen w-full"
      style={{ background: 'oklch(0.07 0.008 264)' }}
    >
      {/* Grid bg */}
      <div
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(oklch(0.62 0.22 252) 1px, transparent 1px), linear-gradient(90deg, oklch(0.62 0.22 252) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* ── Top bar ── */}
      <div className="relative z-10 px-5 pt-12 pb-2 flex-shrink-0">
        {/* Progress bar */}
        <div
          className="w-full h-1.5 rounded-full mb-5"
          style={{ background: 'oklch(0.16 0.015 264)' }}
        >
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progress}%`,
              background: 'oklch(0.62 0.22 252)',
              boxShadow: '0 0 8px oklch(0.62 0.22 252 / 0.7)',
            }}
          />
        </div>

        {/* Back + counter */}
        <div className="flex items-center justify-between mb-5">
          <button
            onClick={handleBack}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: 'oklch(0.13 0.013 264)', border: '1px solid oklch(0.62 0.22 252 / 0.2)' }}
          >
            <ChevronLeft size={18} style={{ color: 'oklch(0.72 0.22 252)' }} />
          </button>
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{ background: 'oklch(0.62 0.22 252 / 0.1)', border: '1px solid oklch(0.62 0.22 252 / 0.2)' }}
          >
            <span className="text-xs font-black" style={{ color: 'oklch(0.72 0.22 252)' }}>
              {currentStep + 1}/{questions.length}
            </span>
          </div>
          <button
            onClick={() => navigate('/login')}
            className="text-xs font-semibold text-muted-foreground px-2"
          >
            Pular
          </button>
        </div>

        {/* Question header */}
        <div className="mb-2">
          <h1 className="text-xl font-black text-foreground leading-tight">{question.question}</h1>
          {question.subtitle && (
            <p className="text-muted-foreground text-xs mt-1 leading-relaxed">{question.subtitle}</p>
          )}
        </div>
      </div>

      {/* ── Header image (optional) ── */}
      {question.headerImage && (
        <div className="relative z-10 mx-5 mb-4 flex-shrink-0">
          <img
            src={question.headerImage}
            alt=""
            className="w-full h-36 object-cover rounded-2xl"
            style={{ border: '1px solid oklch(0.62 0.22 252 / 0.2)' }}
          />
          <div
            className="absolute inset-0 rounded-2xl"
            style={{ background: 'oklch(0.07 0.008 264 / 0.4)' }}
          />
        </div>
      )}

      {/* ── Question content ── */}
      <div
        key={currentStep}
        className="flex-1 px-5 relative z-10 overflow-y-auto animate-in fade-in slide-in-from-right-3 duration-350"
      >

        {/* GENDER */}
        {question.type === 'gender' && (
          <div className="grid grid-cols-2 gap-4 mt-2">
            {question.answers!.map((ans) => {
              const isSel = selected === ans.id;
              return (
                <button
                  key={ans.id}
                  onClick={() => setSelected(ans.id)}
                  className="flex flex-col items-center gap-3 py-6 rounded-3xl transition-all active:scale-95"
                  style={{
                    background: isSel ? 'oklch(0.62 0.22 252)' : 'oklch(0.11 0.012 264)',
                    border: isSel ? '2px solid oklch(0.72 0.22 252)' : '2px solid oklch(0.20 0.018 264)',
                    boxShadow: isSel ? '0 0 20px oklch(0.62 0.22 252 / 0.3)' : 'none',
                  }}
                >
                  <GenderFigure gender={ans.id} selected={isSel} />
                  <span
                    className="font-black text-base"
                    style={{ color: isSel ? 'oklch(0.97 0 0)' : 'oklch(0.70 0.01 264)' }}
                  >
                    {ans.label}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* BODY SHAPE */}
        {question.type === 'body-shape' && (
          <div className="grid grid-cols-2 gap-3 mt-2">
            {question.answers!.map((ans) => {
              const isSel = selected === ans.id;
              const gender = (answers['gender'] as string) || 'male';
              return (
                <button
                  key={ans.id}
                  onClick={() => setSelected(ans.id)}
                  className="flex flex-col items-center gap-2 py-5 rounded-3xl transition-all active:scale-95"
                  style={{
                    background: isSel ? 'oklch(0.62 0.22 252 / 0.12)' : 'oklch(0.11 0.012 264)',
                    border: isSel ? '2px solid oklch(0.72 0.22 252)' : '2px solid oklch(0.20 0.018 264)',
                    boxShadow: isSel ? '0 0 16px oklch(0.62 0.22 252 / 0.2)' : 'none',
                  }}
                >
                  <BodyFigure type={ans.id} gender={gender} selected={isSel} />
                  <span
                    className="font-bold text-sm"
                    style={{ color: isSel ? 'oklch(0.72 0.22 252)' : 'oklch(0.65 0.01 264)' }}
                  >
                    {ans.label}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* IMAGE CHOICE */}
        {question.type === 'image-choice' && (
          <div className="grid grid-cols-2 gap-3 mt-2 pb-4">
            {question.answers!.map((ans) => {
              const isSel = selected === ans.id;
              return (
                <button
                  key={ans.id}
                  onClick={() => setSelected(ans.id)}
                  className="relative rounded-2xl overflow-hidden transition-all active:scale-95"
                  style={{
                    height: '120px',
                    border: isSel ? '2px solid oklch(0.72 0.22 252)' : '2px solid oklch(0.20 0.018 264)',
                    boxShadow: isSel ? '0 0 16px oklch(0.62 0.22 252 / 0.3)' : 'none',
                  }}
                >
                  {ans.image && (
                    <img src={ans.image} alt={ans.label} className="absolute inset-0 w-full h-full object-cover" />
                  )}
                  <div
                    className="absolute inset-0"
                    style={{ background: isSel ? 'oklch(0.07 0.008 264 / 0.5)' : 'oklch(0.07 0.008 264 / 0.6)' }}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-end pb-3">
                    <span className="font-black text-sm" style={{ color: 'oklch(0.97 0 0)' }}>
                      {ans.label}
                    </span>
                  </div>
                  {isSel && (
                    <div
                      className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ background: 'oklch(0.62 0.22 252)' }}
                    >
                      <Check size={13} style={{ color: 'oklch(0.97 0 0)' }} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* SINGLE CHOICE */}
        {question.type === 'single' && (
          <div className="space-y-3 mt-2 pb-4">
            {question.answers!.map((ans) => {
              const isSel = selected === ans.id;
              return (
                <button
                  key={ans.id}
                  onClick={() => setSelected(ans.id)}
                  className="w-full flex items-center gap-4 p-4 rounded-2xl text-left transition-all active:scale-[0.98]"
                  style={{
                    background: isSel ? 'oklch(0.62 0.22 252 / 0.1)' : 'oklch(0.11 0.012 264)',
                    border: isSel ? '1.5px solid oklch(0.72 0.22 252 / 0.6)' : '1.5px solid oklch(0.20 0.018 264)',
                    boxShadow: isSel ? '0 0 12px oklch(0.62 0.22 252 / 0.12)' : 'none',
                  }}
                >
                  <div
                    className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center"
                    style={{
                      border: isSel ? '2px solid oklch(0.72 0.22 252)' : '2px solid oklch(0.30 0.018 264)',
                      background: isSel ? 'oklch(0.62 0.22 252)' : 'transparent',
                    }}
                  >
                    {isSel && <Check size={13} style={{ color: 'oklch(0.97 0 0)' }} />}
                  </div>
                  <span
                    className="font-bold text-sm flex-1"
                    style={{ color: isSel ? 'oklch(0.97 0 0)' : 'oklch(0.80 0.01 264)' }}
                  >
                    {ans.label}
                  </span>
                  {isSel && (
                    <ChevronRight size={16} style={{ color: 'oklch(0.72 0.22 252)' }} />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* SCROLL PICKER */}
        {question.type === 'scroll-picker' && (
          <div className="flex flex-col items-center justify-center mt-4 pb-4">
            <ScrollPicker
              min={question.min!}
              max={question.max!}
              step={question.step ?? 1}
              unit={question.unit ?? ''}
              value={pickerValue}
              onChange={(v) => setSelected(v)}
            />
          </div>
        )}
      </div>

      {/* ── CTA ── */}
      <div className="relative z-10 px-5 pb-12 pt-4 flex-shrink-0">
        <button
          onClick={handleNext}
          disabled={!canProceed}
          className="w-full h-14 text-base font-black rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-35"
          style={{
            background: canProceed ? 'oklch(0.62 0.22 252)' : 'oklch(0.16 0.015 264)',
            color: 'oklch(0.97 0 0)',
            boxShadow: canProceed
              ? '0 0 20px oklch(0.62 0.22 252 / 0.35), 0 4px 16px oklch(0.62 0.22 252 / 0.2)'
              : 'none',
          }}
        >
          {currentStep < questions.length - 1 ? (
            <> Próximo <ChevronRight size={18} /></>
          ) : (
            <> <Zap size={18} fill="currentColor" /> Ver meu plano </>
          )}
        </button>
      </div>
    </div>
  );
}
