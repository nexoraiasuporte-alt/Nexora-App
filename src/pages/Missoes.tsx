import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Target, Zap, Wallet, CheckCircle2, Trophy, Lock } from 'lucide-react';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { missions } from '@/lib/nexora-data';
import { toast } from 'sonner';

export default function Missoes() {
  const navigate = useNavigate();

  const weeklyMissions = missions.filter((m) => m.type === 'weekly');
  const monthlyMissions = missions.filter((m) => m.type === 'monthly');

  const completedWeekly = weeklyMissions.filter((m) => m.progress >= m.target).length;

  const handleClaim = (missionId: string) => {
    const mission = missions.find((m) => m.id === missionId);
    if (mission && mission.progress >= mission.target) {
      toast.success(`Recompensa coletada! +${mission.reward} ${mission.rewardType === 'points' ? 'pontos' : 'XP'}`);
    }
  };

  const MissionCard = ({ mission }: { mission: typeof missions[0] }) => {
    const isComplete = mission.progress >= mission.target;
    const progressPct = Math.min((mission.progress / mission.target) * 100, 100);

    return (
      <div
        className={`bg-card rounded-2xl p-4 border ${
          isComplete ? 'border-primary border-opacity-50' : 'border-border'
        }`}
      >
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2 flex-1">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                isComplete ? 'bg-primary' : 'bg-secondary'
              }`}
            >
              {isComplete ? (
                <CheckCircle2 size={18} className="text-primary-foreground" />
              ) : (
                <Target size={18} className="text-muted-foreground" />
              )}
            </div>
            <div className="flex-1">
              <p className={`font-bold text-sm ${isComplete ? 'text-primary' : 'text-foreground'}`}>
                {mission.title}
              </p>
              <p className="text-muted-foreground text-xs">{mission.description}</p>
            </div>
          </div>

          <button
            onClick={() => handleClaim(mission.id)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold ml-2 ${
              isComplete
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-muted-foreground'
            }`}
          >
            {mission.rewardType === 'points' ? (
              <Wallet size={11} />
            ) : (
              <Zap size={11} />
            )}
            +{mission.reward}
          </button>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${isComplete ? 'bg-primary' : 'bg-muted-foreground'}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-xs text-muted-foreground font-bold">
            {mission.progress}/{mission.target}
          </span>
        </div>
      </div>
    );
  };

  // Locked premium missions
  const lockedMissions = [
    { title: 'Atleta Elite', desc: 'Treinar 5x semana por 4 semanas', reward: 150, type: 'xp' as const, plan: 'Elite' },
    { title: 'Nutri Perfeito', desc: 'Registrar todas as refeições por 30 dias', reward: 200, type: 'points' as const, plan: 'Pro' },
  ];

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
          <h1 className="text-lg font-black text-foreground">Missões</h1>
          <p className="text-xs text-muted-foreground">Desafios ativos</p>
        </div>
      </div>

      {/* Summary card */}
      <div className="mx-5 mt-4 bg-card rounded-3xl p-4 border border-border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">Semana Atual</p>
            <p className="text-foreground font-black text-xl mt-1">
              {completedWeekly}/{weeklyMissions.length} missões
            </p>
            <p className="text-muted-foreground text-xs mt-0.5">concluídas</p>
          </div>
          <div className="flex items-center gap-3">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  i < completedWeekly ? 'bg-primary' : 'bg-secondary'
                }`}
              >
                {i < completedWeekly ? (
                  <CheckCircle2 size={18} className="text-primary-foreground" />
                ) : (
                  <Target size={18} className="text-muted-foreground" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Potential rewards */}
        <div className="flex gap-3 mt-4 pt-4 border-t border-border">
          <div className="flex-1 text-center">
            <p className="text-primary font-black text-lg">+80</p>
            <p className="text-muted-foreground text-xs">pontos potenciais</p>
          </div>
          <div className="w-px bg-border" />
          <div className="flex-1 text-center">
            <p className="text-chart-2 font-black text-lg">+90</p>
            <p className="text-muted-foreground text-xs">XP potencial</p>
          </div>
        </div>
      </div>

      {/* Weekly missions */}
      <div className="px-5 mt-5">
        <div className="flex items-center gap-2 mb-3">
          <Target size={16} className="text-primary" />
          <h2 className="text-sm font-black text-foreground">Missões Semanais</h2>
        </div>
        <div className="space-y-3">
          {weeklyMissions.map((m) => (
            <MissionCard key={m.id} mission={m} />
          ))}
        </div>
      </div>

      {/* Monthly missions */}
      <div className="px-5 mt-5">
        <div className="flex items-center gap-2 mb-3">
          <Trophy size={16} className="text-chart-4" />
          <h2 className="text-sm font-black text-foreground">Missões Mensais</h2>
        </div>
        <div className="space-y-3">
          {monthlyMissions.map((m) => (
            <MissionCard key={m.id} mission={m} />
          ))}
        </div>
      </div>

      {/* Locked premium missions */}
      <div className="px-5 mt-5 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Lock size={16} className="text-muted-foreground" />
          <h2 className="text-sm font-black text-muted-foreground">Missões Premium</h2>
        </div>
        <div className="space-y-3">
          {lockedMissions.map((m, i) => (
            <div key={i} className="bg-card rounded-2xl p-4 border border-border opacity-60">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2 flex-1">
                  <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center">
                    <Lock size={16} className="text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-foreground font-bold text-sm">{m.title}</p>
                    <p className="text-muted-foreground text-xs">{m.desc}</p>
                  </div>
                </div>
                <span className="text-xs bg-secondary text-muted-foreground px-2 py-1 rounded-full font-bold">
                  {m.plan}
                </span>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={() => navigate('/planos')}
          className="w-full mt-3 h-12 bg-primary rounded-2xl text-primary-foreground font-bold text-sm"
        >
          Desbloquear com Pro
        </button>
      </div>
    </MobileLayout>
  );
}
