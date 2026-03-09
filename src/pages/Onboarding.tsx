import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, Trophy, Apple, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const LOGO_URL = 'https://pub-c0bfb119504542e0b2e6ebc8f6b3b1df.r2.dev/user-uploads/user_35OdVWeyeILxxAPeIaNYaH9emCj/c1da2be1-e95c-44d0-b037-09a5d1b849dd.png';

const slides = [
  {
    icon: Dumbbell,
    title: 'Treinos Personalizados',
    subtitle: 'Nossa IA cria treinos ideais para seu corpo e objetivo, adaptando conforme você evolui.',
    bg: 'bg-primary',
  },
  {
    icon: Apple,
    title: 'Nutrição Inteligente',
    subtitle: 'Fotografe sua refeição e a IA analisa calorias, proteínas e macros automaticamente.',
    bg: 'bg-chart-2',
  },
  {
    icon: Trophy,
    title: 'Ganhe Recompensas Reais',
    subtitle: 'Cada treino vira pontos que você troca por produtos físicos, suplementos e descontos.',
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
    <div className="flex flex-col min-h-screen w-full bg-background">
      {/* Top logo */}
      <div className="flex justify-center pt-12 pb-2">
        <img
          src={LOGO_URL}
          alt="Nexora"
          className="rounded-2xl"
          style={{ width: '80px', height: '80px', objectFit: 'cover' }}
        />
      </div>

      {/* Slide content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 animate-in fade-in duration-500">
        <div
          className="flex items-center justify-center rounded-full mb-10"
          style={{ width: '140px', height: '140px', backgroundColor: 'rgba(255,255,255,0.05)' }}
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
        <p className="text-muted-foreground text-center text-base leading-relaxed max-w-xs">
          {slide.subtitle}
        </p>
      </div>

      {/* Dots & CTA */}
      <div className="px-8 pb-14">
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
  );
}
