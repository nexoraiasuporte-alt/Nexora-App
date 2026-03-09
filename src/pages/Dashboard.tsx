import { useNavigate } from 'react-router-dom';
import {
  Zap,
  Flame,
  ChevronRight,
  Bell,
  Dumbbell,
  Trophy,
  Target,
  Apple,
  TrendingUp,
  Star,
  Wallet,
} from 'lucide-react';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { mockUser, todayWorkout, missions, getLevelColor, getXpForLevel, getXpMin } from '@/lib/nexora-data';

export default function Dashboard() {
  const navigate = useNavigate();

  const xpMax = getXpForLevel(mockUser.level);
  const xpMin = getXpMin(mockUser.level);
  const xpProgress = ((mockUser.xp - xpMin) / (xpMax - xpMin)) * 100;

  const activeMissions = missions.filter((m) => !m.completed).slice(0, 2);
  const completedToday = todayWorkout.exercises.filter((e) => e.done).length;
  const totalExercises = todayWorkout.exercises.length;

  return (
    <MobileLayout>
      {/* Header */}
      <div className="px-5 pt-4 pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="flex items-center justify-center rounded-2xl bg-primary text-primary-foreground text-base font-black"
              style={{ width: '44px', height: '44px' }}
            >
              {mockUser.avatar}
            </div>
            <div>
              <p className="text-muted-foreground text-xs font-medium">Olá,</p>
              <p className="text-foreground text-base font-black">{mockUser.name.split(' ')[0]} 👋</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center relative">
              <Bell size={18} className="text-foreground" />
              <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-destructive" />
            </button>
          </div>
        </div>
      </div>

      {/* Level & XP Card */}
      <div className="mx-5 mt-3 bg-card rounded-3xl p-4 border border-border">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Star size={16} fill={getLevelColor(mockUser.level)} color={getLevelColor(mockUser.level)} />
            <span className="font-black text-sm" style={{ color: getLevelColor(mockUser.level) }}>
              {mockUser.level}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-secondary px-3 py-1.5 rounded-full">
              <Zap size={14} className="text-primary" fill="currentColor" />
              <span className="text-primary font-black text-sm">{mockUser.xp} XP</span>
            </div>
            <div className="flex items-center gap-1.5 bg-secondary px-3 py-1.5 rounded-full">
              <Wallet size={14} className="text-chart-4" />
              <span className="font-black text-sm text-foreground">{mockUser.points} pts</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: `${xpProgress}%` }}
            />
          </div>
          <span className="text-xs text-muted-foreground font-semibold">
            {mockUser.xp}/{xpMax}
          </span>
        </div>
      </div>

      {/* Streak Banner */}
      <div className="mx-5 mt-3 bg-card rounded-3xl p-4 border border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-chart-5 bg-opacity-20 flex items-center justify-center">
            <Flame size={22} className="text-chart-5" />
          </div>
          <div>
            <p className="text-foreground font-black text-base">{mockUser.streak} dias seguidos!</p>
            <p className="text-muted-foreground text-xs">Continue treinando para manter</p>
          </div>
        </div>
        <div
          className="text-2xl font-black"
          style={{ color: '#ff6b35' }}
        >
          🔥
        </div>
      </div>

      {/* Treino do dia */}
      <div className="px-5 mt-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-black text-foreground">Treino de Hoje</h2>
          <button
            className="text-primary text-sm font-bold flex items-center gap-1"
            onClick={() => navigate('/treino')}
          >
            Ver tudo <ChevronRight size={14} />
          </button>
        </div>

        <button
          className="w-full bg-primary rounded-3xl p-5 text-left"
          onClick={() => navigate('/treino')}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary-foreground bg-opacity-20 rounded-2xl flex items-center justify-center">
                <Dumbbell size={24} className="text-primary-foreground" />
              </div>
              <div>
                <p className="text-primary-foreground font-black text-base">{todayWorkout.name}</p>
                <p className="text-primary-foreground text-opacity-70 text-xs font-medium opacity-80">
                  {todayWorkout.duration} min · {totalExercises} exercícios
                </p>
              </div>
            </div>
            <ChevronRight size={20} className="text-primary-foreground opacity-70" />
          </div>

          {/* Progress bar */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2 bg-primary-foreground bg-opacity-20 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary-foreground rounded-full"
                style={{ width: `${(completedToday / totalExercises) * 100}%` }}
              />
            </div>
            <span className="text-primary-foreground font-bold text-xs opacity-90">
              {completedToday}/{totalExercises}
            </span>
          </div>

          {/* Rewards */}
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1.5">
              <Zap size={14} className="text-primary-foreground opacity-80" />
              <span className="text-primary-foreground text-xs font-bold opacity-80">+{todayWorkout.xpReward} XP</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Star size={14} className="text-primary-foreground opacity-80" />
              <span className="text-primary-foreground text-xs font-bold opacity-80">+{todayWorkout.pointsReward} pontos</span>
            </div>
          </div>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="px-5 mt-4">
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Treinos', value: '8', sub: 'esse mês', icon: Dumbbell, color: 'text-primary' },
            { label: 'Calorias', value: '2.1k', sub: 'hoje', icon: Apple, color: 'text-chart-5' },
            { label: 'Progresso', value: '78kg', sub: '-4kg total', icon: TrendingUp, color: 'text-chart-2' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-card rounded-2xl p-3 border border-border">
                <Icon size={18} className={stat.color} />
                <p className="text-foreground font-black text-lg mt-2 leading-none">{stat.value}</p>
                <p className="text-muted-foreground text-xs mt-1 font-medium">{stat.sub}</p>
                <p className="text-muted-foreground text-xs font-medium">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Missões Ativas */}
      <div className="px-5 mt-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-black text-foreground">Missões Ativas</h2>
          <button
            className="text-primary text-sm font-bold flex items-center gap-1"
            onClick={() => navigate('/missoes')}
          >
            Ver todas <ChevronRight size={14} />
          </button>
        </div>

        <div className="space-y-3">
          {activeMissions.map((mission) => (
            <div key={mission.id} className="bg-card rounded-2xl p-4 border border-border">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Target size={16} className="text-primary" />
                  <p className="text-foreground font-bold text-sm">{mission.title}</p>
                </div>
                <div className="flex items-center gap-1 bg-primary bg-opacity-20 px-2 py-0.5 rounded-full">
                  {mission.rewardType === 'points' ? (
                    <Wallet size={12} className="text-primary" />
                  ) : (
                    <Zap size={12} className="text-primary" />
                  )}
                  <span className="text-primary text-xs font-bold">+{mission.reward}</span>
                </div>
              </div>
              <p className="text-muted-foreground text-xs mb-2">{mission.description}</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${(mission.progress / mission.target) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground font-semibold">
                  {mission.progress}/{mission.target}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick access bottom */}
      <div className="px-5 mb-6">
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Níveis', icon: Trophy, path: '/niveis', color: 'text-chart-4' },
            { label: 'Carteira', icon: Wallet, path: '/carteira', color: 'text-primary' },
            { label: 'Loja', icon: Star, path: '/loja', color: 'text-chart-2' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className="bg-card rounded-2xl p-3 border border-border flex flex-col items-center gap-2"
              >
                <Icon size={20} className={item.color} />
                <span className="text-xs font-bold text-foreground">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </MobileLayout>
  );
}
