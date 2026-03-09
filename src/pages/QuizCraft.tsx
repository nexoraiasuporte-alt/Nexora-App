import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Target,
  Dumbbell,
  Flame,
  Zap,
  ChevronRight,
  Check,
  User,
  Apple,
  Clock,
  Trophy,
  Star,
} from 'lucide-react';

interface QuizAnswer {
  goal?: string;
  level?: string;
  frequency?: string;
  diet?: string;
  motivation?: string;
}

interface QuizStep {
  id: keyof QuizAnswer;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  iconColor: string;
  options: {
    value: string;
    label: string;
    desc: string;
    icon: React.ElementType;
    color: string;
  }[];
}

const steps: QuizStep[] = [
  {
    id: 'goal',
    title: 'Qual é seu objetivo?',
    subtitle: 'Vamos personalizar tudo para você',
    icon: Target,
    iconColor: 'oklch(0.72 0.22 252)',
    options: [
      { value: 'hipertrofia', label: 'Ganhar massa muscular', desc: 'Aumentar músculos e força', icon: Dumbbell, color: 'oklch(0.72 0.22 252)' },
      { value: 'emagrecer', label: 'Perder peso', desc: 'Queimar gordura e definir', icon: Flame, color: 'oklch(0.72 0.22 40)' },
      { value: 'condicionamento', label: 'Melhorar condicionamento', desc: 'Resistência e saúde geral', icon: Zap, color: 'oklch(0.72 0.24 298)' },
      { value: 'saude', label: 'Saúde e bem-estar', desc: 'Vida saudável e mais energia', icon: Star, color: 'oklch(0.78 0.18 75)' },
    ],
  },
  {
    id: 'level',
    title: 'Qual seu nível atual?',
    subtitle: 'Sua experiência com treinos',
    icon: Trophy,
    iconColor: 'oklch(0.72 0.24 298)',
    options: [
      { value: 'iniciante', label: 'Iniciante', desc: 'Menos de 6 meses de treino', icon: Star, color: 'oklch(0.72 0.22 252)' },
      { value: 'intermediario', label: 'Intermediário', desc: '6 meses a 2 anos treinando', icon: Zap, color: 'oklch(0.72 0.22 40)' },
      { value: 'avancado', label: 'Avançado', desc: 'Mais de 2 anos de treino', icon: Dumbbell, color: 'oklch(0.72 0.24 298)' },
      { value: 'atleta', label: 'Atleta', desc: 'Competidor ou alto rendimento', icon: Trophy, color: 'oklch(0.78 0.18 75)' },
    ],
  },
  {
    id: 'frequency',
    title: 'Quantos dias por semana?',
    subtitle: 'Quantos dias você pode treinar',
    icon: Clock,
    iconColor: 'oklch(0.78 0.18 75)',
    options: [
      { value: '2-3', label: '2 a 3 dias', desc: 'Treino básico semanal', icon: Clock, color: 'oklch(0.72 0.22 252)' },
      { value: '4-5', label: '4 a 5 dias', desc: 'Rotina intermediária', icon: Zap, color: 'oklch(0.72 0.24 298)' },
      { value: '6+', label: '6 ou mais dias', desc: 'Dedicação máxima', icon: Flame, color: 'oklch(0.72 0.22 40)' },
      { value: 'variavel', label: 'Variável', desc: 'Depende da semana', icon: Star, color: 'oklch(0.78 0.18 75)' },
    ],
  },
  {
    id: 'diet',
    title: 'Como é sua alimentação?',
    subtitle: 'Seu estilo alimentar hoje',
    icon: Apple,
    iconColor: 'oklch(0.72 0.22 40)',
    options: [
      { value: 'normal', label: 'Normal / Sem restrição', desc: 'Como de tudo sem restrições', icon: Apple, color: 'oklch(0.72 0.22 252)' },
      { value: 'fit', label: 'Alimentação fit', desc: 'Já me preocupo com nutrição', icon: Zap, color: 'oklch(0.72 0.22 40)' },
      { value: 'vegano', label: 'Vegano / Vegetariano', desc: 'Sem produtos de origem animal', icon: Star, color: 'oklch(0.72 0.24 298)' },
      { value: 'low-carb', label: 'Low Carb / Keto', desc: 'Dieta com baixo carboidrato', icon: Flame, color: 'oklch(0.78 0.18 75)' },
    ],
  },
  {
    id: 'motivation',
    title: 'O que mais te motiva?',
    subtitle: 'Vamos usar isso a seu favor',
    icon: Flame,
    iconColor: 'oklch(0.72 0.22 40)',
    options: [
      { value: 'recompensas', label: 'Ganhar recompensas', desc: 'Pontos, prêmios e descontos', icon: Trophy, color: 'oklch(0.78 0.18 75)' },
      { value: 'evolucao', label: 'Ver minha evolução', desc: 'Gráficos e resultados visíveis', icon: Zap, color: 'oklch(0.72 0.22 252)' },
      { value: 'desafios', label: 'Vencer desafios', desc: 'Missões e metas diárias', icon: Target, color: 'oklch(0.72 0.24 298)' },
      { value: 'comunidade', label: 'Competir com amigos', desc: 'Ranking e comunidade', icon: User, color: 'oklch(0.72 0.22 40)' },
    ],
  },
];

export default function QuizCraft() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const step = steps[currentStep];
  const StepIcon = step.icon;
  const progress = ((currentStep) / steps.length) * 100;

  const handleSelect = (value: string) => {
    setSelected(value);
  };

  const handleNext = () => {
    if (!selected) return;

    const newAnswers = { ...answers, [step.id]: selected };
    setAnswers(newAnswers);

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  };

  const handleFinish = () => {
    navigate('/login');
  };

  if (showResult) {
    return (
      <div
        className="flex flex-col min-h-screen w-full items-center justify-center px-6"
        style={{ background: 'oklch(0.07 0.008 264)' }}
      >
        {/* Grid background */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(oklch(0.62 0.22 252) 1px, transparent 1px),
              linear-gradient(90deg, oklch(0.62 0.22 252) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative z-10 flex flex-col items-center text-center gap-6 animate-in fade-in duration-700">
          {/* Trophy glow */}
          <div className="relative">
            <div
              className="absolute -inset-6 rounded-full"
              style={{
                background: 'oklch(0.62 0.22 252 / 0.08)',
                boxShadow: '0 0 40px oklch(0.62 0.22 252 / 0.2), 0 0 80px oklch(0.42 0.22 298 / 0.1)',
                filter: 'blur(12px)',
              }}
            />
            <div
              className="relative flex items-center justify-center rounded-3xl"
              style={{
                width: '96px',
                height: '96px',
                background: 'oklch(0.62 0.22 252 / 0.12)',
                border: '1px solid oklch(0.62 0.22 252 / 0.4)',
              }}
            >
              <Trophy
                size={48}
                style={{
                  color: 'oklch(0.78 0.18 75)',
                  filter: 'drop-shadow(0 0 8px oklch(0.78 0.18 75 / 0.6))',
                }}
              />
            </div>
          </div>

          <div>
            <h2
              className="text-3xl font-black mb-2"
              style={{
                color: 'oklch(0.72 0.22 252)',
                textShadow: '0 0 20px oklch(0.72 0.22 252 / 0.4)',
              }}
            >
              Perfil Criado!
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed max-w-xs">
              A Nexora IA vai montar treinos e nutrição 100% personalizados para o seu perfil.
            </p>
          </div>

          {/* Summary cards */}
          <div className="w-full space-y-3 mt-2">
            {[
              { label: 'Objetivo', value: answers.goal, icon: Target, color: 'oklch(0.72 0.22 252)' },
              { label: 'Nível', value: answers.level, icon: Trophy, color: 'oklch(0.78 0.18 75)' },
              { label: 'Frequência', value: answers.frequency, icon: Clock, color: 'oklch(0.72 0.24 298)' },
            ].map((item) => {
              const ItemIcon = item.icon;
              const stepData = steps.find(s => s.id === item.label.toLowerCase() ||
                (item.label === 'Objetivo' && s.id === 'goal') ||
                (item.label === 'Nível' && s.id === 'level') ||
                (item.label === 'Frequência' && s.id === 'frequency'));
              const option = stepData?.options.find(o => o.value === item.value);
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-2xl p-3 text-left"
                  style={{
                    background: 'oklch(0.11 0.012 264)',
                    border: `1px solid ${item.color.replace(')', ' / 0.25)')}`,
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${item.color.replace(')', ' / 0.1)')}` }}
                  >
                    <ItemIcon size={18} style={{ color: item.color }} />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs font-medium">{item.label}</p>
                    <p className="text-foreground font-bold text-sm capitalize">
                      {option?.label || item.value}
                    </p>
                  </div>
                  <div
                    className="ml-auto w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ background: 'oklch(0.62 0.22 252)' }}
                  >
                    <Check size={12} style={{ color: 'oklch(0.97 0 0)' }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* XP Reward */}
          <div
            className="flex items-center gap-2 px-5 py-3 rounded-full"
            style={{
              background: 'oklch(0.62 0.22 252 / 0.1)',
              border: '1px solid oklch(0.62 0.22 252 / 0.3)',
            }}
          >
            <Zap
              size={16}
              fill="currentColor"
              style={{
                color: 'oklch(0.72 0.22 252)',
                filter: 'drop-shadow(0 0 4px oklch(0.72 0.22 252 / 0.8))',
              }}
            />
            <span
              className="font-black text-sm"
              style={{ color: 'oklch(0.72 0.22 252)' }}
            >
              +50 XP de boas-vindas desbloqueado!
            </span>
          </div>

          {/* CTA */}
          <button
            onClick={handleFinish}
            className="w-full h-14 text-base font-black rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95"
            style={{
              background: 'oklch(0.62 0.22 252)',
              color: 'oklch(0.97 0 0)',
              boxShadow: '0 0 20px oklch(0.62 0.22 252 / 0.35), 0 4px 16px oklch(0.62 0.22 252 / 0.2)',
            }}
          >
            <Zap size={18} fill="currentColor" />
            Entrar no App
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col min-h-screen w-full"
      style={{ background: 'oklch(0.07 0.008 264)' }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(oklch(0.62 0.22 252) 1px, transparent 1px),
            linear-gradient(90deg, oklch(0.62 0.22 252) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Header */}
      <div className="relative z-10 px-5 pt-12 pb-4">
        {/* Progress bar */}
        <div
          className="w-full h-1.5 rounded-full mb-6"
          style={{ background: 'oklch(0.16 0.015 264)' }}
        >
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progress}%`,
              background: 'oklch(0.62 0.22 252)',
              boxShadow: '0 0 8px oklch(0.62 0.22 252 / 0.6)',
            }}
          />
        </div>

        {/* Step counter */}
        <div className="flex items-center justify-between mb-6">
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{
              background: 'oklch(0.62 0.22 252 / 0.1)',
              border: '1px solid oklch(0.62 0.22 252 / 0.2)',
            }}
          >
            <span
              className="text-xs font-black"
              style={{ color: 'oklch(0.72 0.22 252)' }}
            >
              {currentStep + 1}/{steps.length}
            </span>
          </div>
          <button
            onClick={() => navigate('/login')}
            className="text-xs font-semibold text-muted-foreground"
          >
            Pular
          </button>
        </div>

        {/* Question icon */}
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center"
            style={{
              background: `${step.iconColor.replace(')', ' / 0.12)')}`,
              border: `1px solid ${step.iconColor.replace(')', ' / 0.3)')}`,
            }}
          >
            <StepIcon
              size={22}
              style={{
                color: step.iconColor,
                filter: `drop-shadow(0 0 4px ${step.iconColor.replace(')', ' / 0.5)')})`,
              }}
            />
          </div>
          <div>
            <h1 className="text-xl font-black text-foreground leading-tight">{step.title}</h1>
            <p className="text-muted-foreground text-xs mt-0.5">{step.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Options */}
      <div className="flex-1 px-5 relative z-10">
        <div className="space-y-3 animate-in fade-in slide-in-from-right-4 duration-400">
          {step.options.map((option) => {
            const OptionIcon = option.icon;
            const isSelected = selected === option.value;
            return (
              <button
                key={option.value}
                onClick={() => handleSelect(option.value)}
                className="w-full flex items-center gap-4 p-4 rounded-2xl text-left transition-all active:scale-[0.98]"
                style={{
                  background: isSelected
                    ? `${option.color.replace(')', ' / 0.1)')}`
                    : 'oklch(0.11 0.012 264)',
                  border: isSelected
                    ? `1.5px solid ${option.color.replace(')', ' / 0.6)')}`
                    : '1.5px solid oklch(0.20 0.018 264)',
                  boxShadow: isSelected
                    ? `0 0 12px ${option.color.replace(')', ' / 0.15)')}`
                    : 'none',
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: isSelected
                      ? `${option.color.replace(')', ' / 0.15)')}`
                      : 'oklch(0.16 0.015 264)',
                    border: isSelected
                      ? `1px solid ${option.color.replace(')', ' / 0.4)')}`
                      : '1px solid oklch(0.22 0.018 264)',
                  }}
                >
                  <OptionIcon
                    size={20}
                    style={{
                      color: isSelected ? option.color : 'oklch(0.45 0.02 264)',
                      filter: isSelected ? `drop-shadow(0 0 4px ${option.color.replace(')', ' / 0.6)')})` : 'none',
                    }}
                  />
                </div>
                <div className="flex-1">
                  <p
                    className="font-bold text-sm"
                    style={{ color: isSelected ? 'oklch(0.97 0 0)' : 'oklch(0.80 0.01 264)' }}
                  >
                    {option.label}
                  </p>
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: isSelected ? 'oklch(0.70 0.01 264)' : 'oklch(0.45 0.02 264)' }}
                  >
                    {option.desc}
                  </p>
                </div>
                {isSelected && (
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: option.color }}
                  >
                    <Check size={14} style={{ color: 'oklch(0.07 0.008 264)' }} />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="px-5 pb-12 pt-6 relative z-10">
        <button
          onClick={handleNext}
          disabled={!selected}
          className="w-full h-14 text-base font-black rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
          style={{
            background: selected ? 'oklch(0.62 0.22 252)' : 'oklch(0.16 0.015 264)',
            color: 'oklch(0.97 0 0)',
            boxShadow: selected
              ? '0 0 20px oklch(0.62 0.22 252 / 0.35), 0 4px 16px oklch(0.62 0.22 252 / 0.2)'
              : 'none',
          }}
        >
          {currentStep < steps.length - 1 ? (
            <>
              Próximo <ChevronRight size={18} />
            </>
          ) : (
            <>
              <Zap size={18} fill="currentColor" />
              Finalizar Perfil
            </>
          )}
        </button>
      </div>
    </div>
  );
}
