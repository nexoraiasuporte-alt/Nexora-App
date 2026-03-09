import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, Trophy, Apple, ChevronRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const slides = [
  {
    icon: Dumbbell,
    title: 'Treinos Personalizados',
    subtitle: 'Nossa IA cria treinos ideais para seu corpo e objetivo, adaptando conforme você evolui.',
    color: 'text-primary',
    bg: 'bg-primary',
  },
  {
    icon: Apple,
    title: 'Nutrição Inteligente',
    subtitle: 'Fotografe sua refeição e a IA analisa calorias, proteínas e macros automaticamente.',
    color: 'text-chart-2',
    bg: 'bg-chart-2',
  },
  {
    icon: Trophy,
    title: 'Ganhe Recompensas Reais',
    subtitle: 'Cada treino vira pontos que você troca por produtos físicos, suplementos e descontos.',
    color: 'text-chart-4',
    bg: 'bg-chart-4',
  },
];

export default function Onboarding() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  const slide = slides[current];
  const Icon = slide.icon;

  const handleNext = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div
        className="relative bg-background flex flex-col overflow-hidden"
        style={{
          width: '390px',
          height: '844px',
          borderRadius: '40px',
          boxShadow: '0 0 0 2px rgba(255,255,255,0.08), 0 30px 80px rgba(0,0,0,0.8)',
        }}
      >
        {/* Top logo */}
        <div className="flex justify-center pt-14 pb-2">
          <div className="flex items-center gap-2">
            <Zap size={20} className="text-primary" fill="currentColor" />
            <span className="text-lg font-black text-foreground tracking-tight">NEXORA</span>
          </div>
        </div>

        {/* Slide content */}
        <div className="flex-1 flex flex-col items-center justify-center px-8 animate-in fade-in duration-500">
          {/* Icon circle */}
          <div
            className={`flex items-center justify-center rounded-full mb-10 ${slide.bg} bg-opacity-20`}
            style={{ width: '140px', height: '140px', backgroundColor: 'rgba(var(--primary), 0.1)' }}
          >
            <div
              className={`flex items-center justify-center rounded-full ${slide.bg}`}
              style={{ width: '90px', height: '90px' }}
            >
              <Icon size={44} className="text-primary-foreground" />
            </div>
          </div>

          <h2 className="text-3xl font-black text-foreground text-center mb-4 leading-tight">
            {slide.title}
          </h2>
          <p className="text-muted-foreground text-center text-base leading-relaxed">
            {slide.subtitle}
          </p>
        </div>

        {/* Dots & CTA */}
        <div className="px-8 pb-14">
          {/* Progress dots */}
          <div className="flex justify-center gap-2 mb-8">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all ${
                  i === current ? 'w-8 bg-primary' : 'w-2 bg-muted'
                }`}
              />
            ))}
          </div>

          <Button
            className="w-full h-14 text-base font-bold rounded-2xl bg-primary text-primary-foreground"
            onClick={handleNext}
          >
            {current < slides.length - 1 ? (
              <span className="flex items-center gap-2">
                Próximo <ChevronRight size={20} />
              </span>
            ) : (
              'Começar Agora'
            )}
          </Button>

          {current < slides.length - 1 && (
            <button
              className="w-full text-center text-muted-foreground text-sm mt-4 font-medium"
              onClick={() => navigate('/login')}
            >
              Pular
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
