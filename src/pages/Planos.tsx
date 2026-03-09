import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CheckCircle2, Zap, Star, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { toast } from 'sonner';

const plans = [
  {
    name: 'Básico',
    price: 'R$ 9,90',
    period: '/mês',
    icon: Zap,
    color: '#c0c0c0',
    bgColor: 'rgba(192,192,192,0.1)',
    perks: [
      'Treinos gerados por IA',
      'Sistema de pontos',
      'Sistema de XP e níveis',
      'Missões semanais',
      'Descontos de 10% a 15%',
    ],
    current: false,
  },
  {
    name: 'Pro',
    price: 'R$ 14,90',
    period: '/mês',
    icon: Star,
    color: 'var(--primary)',
    bgColor: 'rgba(var(--primary), 0.1)',
    perks: [
      'Tudo do Básico',
      'IA nutricional (2 fotos/dia)',
      'IA motivacional personalizada',
      'Comunidade social',
      'Mais missões',
      'Descontos de 20% a 30%',
    ],
    current: true,
    recommended: true,
  },
  {
    name: 'Elite',
    price: 'R$ 24,90',
    period: '/mês',
    icon: Crown,
    color: '#ffd700',
    bgColor: 'rgba(255,215,0,0.1)',
    perks: [
      'Tudo do Pro',
      'Análise alimentar até 5x/dia',
      'Missões premium exclusivas',
      'Até 50% de desconto na loja',
      'Campanhas com whey gratuito',
      'Recompensas especiais',
    ],
    current: false,
  },
];

export default function Planos() {
  const navigate = useNavigate();

  const handleSubscribe = (planName: string) => {
    if (planName === 'Pro') {
      toast.success('Você já é assinante Pro!');
    } else {
      toast.success(`Assinatura ${planName} iniciada!`, {
        description: 'Redirecionando para pagamento...',
      });
    }
  };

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
          <h1 className="text-lg font-black text-foreground">Planos</h1>
          <p className="text-xs text-muted-foreground">Escolha seu plano</p>
        </div>
      </div>

      {/* Hero text */}
      <div className="px-5 mt-4 text-center">
        <h2 className="text-2xl font-black text-foreground">Acelere sua Evolução</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Treine mais, ganhe mais recompensas
        </p>
      </div>

      {/* Plans */}
      <div className="px-5 mt-5 mb-6 space-y-4">
        {plans.map((plan) => {
          const Icon = plan.icon;
          return (
            <div
              key={plan.name}
              className={`bg-card rounded-3xl border overflow-hidden ${
                plan.recommended ? 'border-primary border-opacity-60' : 'border-border'
              }`}
            >
              {plan.recommended && (
                <div className="bg-primary text-center py-1.5">
                  <span className="text-primary-foreground text-xs font-black uppercase tracking-wider">
                    Mais Popular
                  </span>
                </div>
              )}

              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center"
                      style={{ backgroundColor: `${plan.color}20` }}
                    >
                      <Icon size={24} color={plan.color} fill={plan.color} />
                    </div>
                    <div>
                      <h3 className="font-black text-lg text-foreground">{plan.name}</h3>
                      {plan.current && (
                        <span className="text-xs text-primary font-bold">Plano atual</span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-foreground font-black text-2xl">{plan.price}</span>
                    <span className="text-muted-foreground text-xs">{plan.period}</span>
                  </div>
                </div>

                <div className="space-y-2 mb-5">
                  {plan.perks.map((perk, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-primary flex-shrink-0" />
                      <span className="text-foreground text-sm">{perk}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className={`w-full h-12 rounded-2xl font-bold text-sm ${
                    plan.current
                      ? 'bg-secondary text-foreground'
                      : 'bg-primary text-primary-foreground'
                  }`}
                  onClick={() => handleSubscribe(plan.name)}
                >
                  {plan.current ? 'Plano Atual' : `Assinar ${plan.name}`}
                </Button>
              </div>
            </div>
          );
        })}

        {/* FAQ */}
        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="text-sm font-black text-foreground mb-3">Dúvidas frequentes</h3>
          {[
            { q: 'Posso cancelar quando quiser?', a: 'Sim, sem multa ou fidelidade.' },
            { q: 'Os pontos expiram?', a: 'Não! Seus pontos não têm prazo de validade.' },
            { q: 'Quando recebo produtos físicos?', a: 'Em até 7 dias úteis após o resgate.' },
          ].map((faq, i) => (
            <div key={i} className={`py-2.5 ${i < 2 ? 'border-b border-border' : ''}`}>
              <p className="text-foreground font-bold text-xs">{faq.q}</p>
              <p className="text-muted-foreground text-xs mt-0.5">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </MobileLayout>
  );
}
