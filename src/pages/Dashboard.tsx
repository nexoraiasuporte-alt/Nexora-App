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
  Cpu,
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
      <div className="px-5 pt-5 pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Avatar with neon ring */}
            <div className="relative">
              <div
                className="flex items-center justify-center rounded-2xl text-base font-black"
                style={{
                  width: '44px',
                  height: '44px',
                  background: 'oklch(0.62 0.22 252)',
                  color: 'oklch(0.97 0 0)',
                  boxShadow: '0 0 12px oklch(0.62 0.22 252 / 0.4)',
                }}
              >
                {mockUser.avatar}
              </div>
            </div>
            <div>
              <p className="text-muted-foreground text-xs font-medium">Olá,</p>
              <p className="text-foreground text-base font-black">{mockUser.name.split(' ')[0]}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/notificacoes')}
              className="w-10 h-10 rounded-full flex items-center justify-center relative"
              style={{
                background: 'oklch(0.13 0.013 264)',
                border: '1px solid oklch(0.42 0.22 298 / 0.2)',
              }}
            >
              <Bell
                size={18}
                style={{ color: 'oklch(0.72 0.24 298)' }}
              />
              <div
                className="absolute top-2 right-2 w-2 h-2 rounded-full"
                style={{
                  background: 'oklch(0.60 0.22 20)',
                  boxShadow: '0 0 4px oklch(0.60 0.22 20 / 0.8)',
                }}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Level & XP Card */}
      <div
        className="mx-5 mt-3 rounded-3xl p-4"
        style={{
          background: 'oklch(0.11 0.012 264)',
          border: '1px solid oklch(0.62 0.22 252 / 0.25)',
          boxShadow: '0 0 20px oklch(0.62 0.22 252 / 0.06)',
        }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Star
              size={16}
              fill={getLevelColor(mockUser.level)}
              style={{ color: getLevelColor(mockUser.level) }}
            />
            <span className="font-black text-sm" style={{ color: getLevelColor(mockUser.level) }}>
              {mockUser.level}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
              style={{
                background: 'oklch(0.62 0.22 252 / 0.1)',
                border: '1px solid oklch(0.62 0.22 252 / 0.2)',
              }}
            >
              <Zap
                size={14}
                fill="currentColor"
                style={{ color: 'oklch(0.72 0.22 252)' }}
              />
              <span
                className="font-black text-sm"
                style={{
                  color: 'oklch(0.72 0.22 252)',
                }}
              >
                {mockUser.xp} XP
              </span>
            </div>
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
              style={{
                background: 'oklch(0.42 0.22 298 / 0.1)',
                border: '1px solid oklch(0.42 0.22 298 / 0.2)',
              }}
            >
              <Wallet
                size={14}
                style={{ color: 'oklch(0.72 0.24 298)' }}
              />
              <span className="font-black text-sm text-foreground">{mockUser.points} pts</span>
            </div>
          </div>
        </div>

        {/* XP Progress Bar with glow */}
        <div className="flex items-center gap-2">
          <div
            className="flex-1 h-2 rounded-full overflow-hidden"
            style={{ background: 'oklch(0.16 0.015 264)' }}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${xpProgress}%`,
                background: 'oklch(0.62 0.22 252)',
                boxShadow: '0 0 8px oklch(0.62 0.22 252 / 0.7)',
              }}
            />
          </div>
          <span className="text-xs text-muted-foreground font-semibold">
            {mockUser.xp}/{xpMax}
          </span>
        </div>
      </div>

      {/* Streak Banner */}
      <div
        className="mx-5 mt-3 rounded-3xl p-4 flex items-center justify-between"
        style={{
          background: 'oklch(0.11 0.012 264)',
          border: '1px solid oklch(0.60 0.22 20 / 0.2)',
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center"
            style={{
              background: 'oklch(0.60 0.22 20 / 0.12)',
              border: '1px solid oklch(0.60 0.22 20 / 0.2)',
            }}
          >
            <Flame
              size={22}
              style={{
                color: 'oklch(0.72 0.22 40)',
                filter: 'drop-shadow(0 0 4px oklch(0.72 0.22 40 / 0.6))',
              }}
            />
          </div>
          <div>
            <p className="text-foreground font-black text-base">{mockUser.streak} dias seguidos!</p>
            <p className="text-muted-foreground text-xs">Continue treinando para manter</p>
          </div>
        </div>
        <div
          className="text-2xl font-black px-3 py-1 rounded-full"
          style={{
            background: 'oklch(0.60 0.22 20 / 0.1)',
            color: 'oklch(0.72 0.22 40)',
          }}
        >
          {mockUser.streak}
        </div>
      </div>

      {/* Treino do dia */}
      <div className="px-5 mt-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-black text-foreground">Treino de Hoje</h2>
          <button
            className="text-sm font-bold flex items-center gap-1"
            style={{ color: 'oklch(0.72 0.22 252)' }}
            onClick={() => navigate('/treino')}
          >
            Ver tudo <ChevronRight size={14} />
          </button>
        </div>

        <button
          className="w-full rounded-3xl p-5 text-left transition-all active:scale-[0.98]"
          onClick={() => navigate('/treino')}
          style={{
            background: 'oklch(0.62 0.22 252)',
            boxShadow: '0 0 24px oklch(0.62 0.22 252 / 0.3), 0 4px 20px oklch(0.62 0.22 252 / 0.15)',
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: 'oklch(0.97 0 0 / 0.12)' }}
              >
                <Dumbbell
                  size={24}
                  style={{ color: 'oklch(0.97 0 0)' }}
                />
              </div>
              <div>
                <p
                  className="font-black text-base"
                  style={{ color: 'oklch(0.97 0 0)' }}
                >
                  {todayWorkout.name}
                </p>
                <p
                  className="text-xs font-medium"
                  style={{ color: 'oklch(0.97 0 0 / 0.7)' }}
                >
                  {todayWorkout.duration} min · {totalExercises} exercícios
                </p>
              </div>
            </div>
            <ChevronRight
              size={20}
              style={{ color: 'oklch(0.97 0 0 / 0.7)' }}
            />
          </div>

          {/* Progress bar */}
          <div className="flex items-center gap-3">
            <div
              className="flex-1 h-2 rounded-full overflow-hidden"
              style={{ background: 'oklch(0.97 0 0 / 0.15)' }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${(completedToday / totalExercises) * 100}%`,
                  background: 'oklch(0.97 0 0)',
                }}
              />
            </div>
            <span
              className="font-bold text-xs"
              style={{ color: 'oklch(0.97 0 0 / 0.9)' }}
            >
              {completedToday}/{totalExercises}
            </span>
          </div>

          {/* Rewards */}
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1.5">
              <Zap
                size={14}
                fill="currentColor"
                style={{ color: 'oklch(0.97 0 0 / 0.8)' }}
              />
              <span
                className="text-xs font-bold"
                style={{ color: 'oklch(0.97 0 0 / 0.8)' }}
              >
                +{todayWorkout.xpReward} XP
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Star
                size={14}
                style={{ color: 'oklch(0.97 0 0 / 0.8)' }}
              />
              <span
                className="text-xs font-bold"
                style={{ color: 'oklch(0.97 0 0 / 0.8)' }}
              >
                +{todayWorkout.pointsReward} pontos
              </span>
            </div>
          </div>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="px-5 mt-4">
        <div className="grid grid-cols-3 gap-3">
          {[
            {
              label: 'Treinos',
              value: '8',
              sub: 'esse mês',
              icon: Dumbbell,
              color: 'oklch(0.72 0.22 252)',
              borderColor: 'oklch(0.62 0.22 252 / 0.2)',
            },
            {
              label: 'Calorias',
              value: '2.1k',
              sub: 'hoje',
              icon: Apple,
              color: 'oklch(0.72 0.22 40)',
              borderColor: 'oklch(0.60 0.22 20 / 0.2)',
            },
            {
              label: 'Progresso',
              value: '78kg',
              sub: '-4kg total',
              icon: TrendingUp,
              color: 'oklch(0.72 0.24 298)',
              borderColor: 'oklch(0.42 0.22 298 / 0.2)',
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl p-3"
                style={{
                  background: 'oklch(0.11 0.012 264)',
                  border: `1px solid ${stat.borderColor}`,
                }}
              >
                <Icon
                  size={18}
                  style={{ color: stat.color }}
                />
                <p
                  className="font-black text-lg mt-2 leading-none"
                  style={{ color: 'oklch(0.97 0 0)' }}
                >
                  {stat.value}
                </p>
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
            className="text-sm font-bold flex items-center gap-1"
            style={{ color: 'oklch(0.72 0.22 252)' }}
            onClick={() => navigate('/missoes')}
          >
            Ver todas <ChevronRight size={14} />
          </button>
        </div>

        <div className="space-y-3">
          {activeMissions.map((mission) => (
            <div
              key={mission.id}
              className="rounded-2xl p-4"
              style={{
                background: 'oklch(0.11 0.012 264)',
                border: '1px solid oklch(0.42 0.22 298 / 0.2)',
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Target
                    size={16}
                    style={{ color: 'oklch(0.72 0.24 298)' }}
                  />
                  <p className="text-foreground font-bold text-sm">{mission.title}</p>
                </div>
                <div
                  className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                  style={{
                    background: 'oklch(0.62 0.22 252 / 0.1)',
                    border: '1px solid oklch(0.62 0.22 252 / 0.2)',
                  }}
                >
                  {mission.rewardType === 'points' ? (
                    <Wallet
                      size={12}
                      style={{ color: 'oklch(0.72 0.22 252)' }}
                    />
                  ) : (
                    <Zap
                      size={12}
                      fill="currentColor"
                      style={{ color: 'oklch(0.72 0.22 252)' }}
                    />
                  )}
                  <span
                    className="text-xs font-bold"
                    style={{ color: 'oklch(0.72 0.22 252)' }}
                  >
                    +{mission.reward}
                  </span>
                </div>
              </div>
              <p className="text-muted-foreground text-xs mb-2">{mission.description}</p>
              <div className="flex items-center gap-2">
                <div
                  className="flex-1 h-1.5 rounded-full overflow-hidden"
                  style={{ background: 'oklch(0.16 0.015 264)' }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(mission.progress / mission.target) * 100}%`,
                      background: 'oklch(0.62 0.24 298)',
                      boxShadow: '0 0 6px oklch(0.62 0.24 298 / 0.5)',
                    }}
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
            {
              label: 'Níveis',
              icon: Trophy,
              path: '/niveis',
              color: 'oklch(0.78 0.18 75)',
              borderColor: 'oklch(0.78 0.18 75 / 0.2)',
            },
            {
              label: 'Carteira',
              icon: Wallet,
              path: '/carteira',
              color: 'oklch(0.72 0.22 252)',
              borderColor: 'oklch(0.62 0.22 252 / 0.2)',
            },
            {
              label: 'Coach IA',
              icon: Cpu,
              path: '/coach',
              color: 'oklch(0.72 0.24 298)',
              borderColor: 'oklch(0.42 0.22 298 / 0.2)',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className="rounded-2xl p-3 flex flex-col items-center gap-2 transition-all active:scale-95"
                style={{
                  background: 'oklch(0.11 0.012 264)',
                  border: `1px solid ${item.borderColor}`,
                }}
              >
                <Icon
                  size={20}
                  style={{ color: item.color }}
                />
                <span className="text-xs font-bold text-foreground">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </MobileLayout>
  );
}
