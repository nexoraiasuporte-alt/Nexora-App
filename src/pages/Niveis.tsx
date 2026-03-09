import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Star, Trophy, Crown, Zap, CheckCircle2, Lock } from 'lucide-react';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { mockUser, getLevelColor, getXpForLevel, getXpMin } from '@/lib/nexora-data';

const levels = [
  {
    name: 'Bronze',
    minXp: 0,
    maxXp: 800,
    color: '#cd7f32',
    bgColor: 'rgba(205,127,50,0.1)',
    perks: ['Missões básicas', 'Loja básica', 'Descontos até 15%'],
    icon: Star,
  },
  {
    name: 'Prata',
    minXp: 800,
    maxXp: 2500,
    color: '#c0c0c0',
    bgColor: 'rgba(192,192,192,0.1)',
    perks: ['Nutrição por IA', 'IA motivacional', 'Descontos até 30%', 'Comunidade'],
    icon: Star,
  },
  {
    name: 'Ouro',
    minXp: 2500,
    maxXp: 5000,
    color: '#ffd700',
    bgColor: 'rgba(255,215,0,0.1)',
    perks: ['Análise corporal IA', 'Missões premium', 'Suplementos na loja', 'Descontos até 40%'],
    icon: Trophy,
  },
  {
    name: 'Elite',
    minXp: 5000,
    maxXp: 10000,
    color: '#00e676',
    bgColor: 'rgba(0,230,118,0.1)',
    perks: ['Tudo desbloqueado', '50% desconto', 'Whey gratuito', 'Missões especiais', 'Campanhas exclusivas'],
    icon: Crown,
  },
];

export default function Niveis() {
  const navigate = useNavigate();

  const currentLevelIndex = levels.findIndex((l) => l.name === mockUser.level);
  const xpMax = getXpForLevel(mockUser.level);
  const xpMin = getXpMin(mockUser.level);
  const xpProgress = ((mockUser.xp - xpMin) / (xpMax - xpMin)) * 100;
  const nextLevel = levels[currentLevelIndex + 1];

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
          <h1 className="text-lg font-black text-foreground">Níveis</h1>
          <p className="text-xs text-muted-foreground">Sua jornada de evolução</p>
        </div>
      </div>

      {/* Current level card */}
      <div className="mx-5 mt-4 bg-card rounded-3xl p-5 border border-border">
        <div className="flex items-center gap-4 mb-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: `${getLevelColor(mockUser.level)}20` }}
          >
            <Star size={32} fill={getLevelColor(mockUser.level)} color={getLevelColor(mockUser.level)} />
          </div>
          <div>
            <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">Nível Atual</p>
            <h2 className="font-black text-2xl" style={{ color: getLevelColor(mockUser.level) }}>
              {mockUser.level}
            </h2>
            <p className="text-muted-foreground text-xs">{mockUser.xp} XP total</p>
          </div>
        </div>

        {/* XP Progress */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-muted-foreground text-xs font-semibold">{mockUser.level}</span>
            <span className="text-muted-foreground text-xs font-semibold">
              {nextLevel ? nextLevel.name : 'Máximo'}
            </span>
          </div>
          <div className="h-3 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${xpProgress}%`, backgroundColor: getLevelColor(mockUser.level) }}
            />
          </div>
          <div className="flex items-center justify-between mt-1.5">
            <span className="text-xs text-muted-foreground">{mockUser.xp} XP</span>
            <span className="text-xs text-muted-foreground">{xpMax} XP</span>
          </div>
        </div>

        {nextLevel && (
          <div className="flex items-center gap-2 bg-secondary rounded-xl p-2.5">
            <Zap size={14} className="text-primary" />
            <span className="text-foreground text-xs font-bold">
              Faltam {xpMax - mockUser.xp} XP para {nextLevel.name}
            </span>
          </div>
        )}
      </div>

      {/* All levels */}
      <div className="px-5 mt-5 mb-6">
        <h3 className="text-sm font-black text-foreground mb-3">Todos os Níveis</h3>
        <div className="space-y-3">
          {levels.map((level, i) => {
            const Icon = level.icon;
            const isCurrentLevel = level.name === mockUser.level;
            const isPassed = i < currentLevelIndex;
            const isLocked = i > currentLevelIndex;

            return (
              <div
                key={level.name}
                className={`bg-card rounded-2xl border overflow-hidden ${
                  isCurrentLevel ? 'border-opacity-60' : 'border-border'
                }`}
                style={isCurrentLevel ? { borderColor: level.color } : {}}
              >
                <div className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center"
                      style={{ backgroundColor: level.bgColor }}
                    >
                      {isPassed ? (
                        <CheckCircle2 size={24} style={{ color: level.color }} />
                      ) : isLocked ? (
                        <Lock size={22} className="text-muted-foreground" />
                      ) : (
                        <Icon size={24} fill={level.color} color={level.color} />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-black text-base" style={{ color: isPassed || isCurrentLevel ? level.color : 'var(--muted-foreground)' }}>
                          {level.name}
                        </h3>
                        {isCurrentLevel && (
                          <span
                            className="text-xs font-bold px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: `${level.color}20`, color: level.color }}
                          >
                            Atual
                          </span>
                        )}
                        {isPassed && (
                          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-primary bg-opacity-20 text-primary">
                            Concluído
                          </span>
                        )}
                      </div>
                      <p className="text-muted-foreground text-xs">{level.minXp} – {level.maxXp} XP</p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    {level.perks.map((perk, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <div
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: isLocked ? 'var(--muted-foreground)' : level.color }}
                        />
                        <span className={`text-xs font-medium ${isLocked ? 'text-muted-foreground' : 'text-foreground'}`}>
                          {perk}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {isCurrentLevel && (
                  <div
                    className="h-1 rounded-b"
                    style={{ width: `${xpProgress}%`, backgroundColor: level.color }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </MobileLayout>
  );
}
