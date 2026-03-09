import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Wallet, Zap, TrendingUp, TrendingDown, ShoppingBag, Star, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { mockUser, pointsHistory } from '@/lib/nexora-data';

export default function Carteira() {
  const navigate = useNavigate();

  const totalEarned = pointsHistory.filter((h) => h.type === 'earn').reduce((s, h) => s + h.points, 0);
  const totalSpent = pointsHistory.filter((h) => h.type === 'spend').reduce((s, h) => s + Math.abs(h.points), 0);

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
          <h1 className="text-lg font-black text-foreground">Carteira</h1>
          <p className="text-xs text-muted-foreground">Seus pontos e histórico</p>
        </div>
      </div>

      {/* Balance card */}
      <div className="mx-5 mt-4 bg-primary rounded-3xl p-6">
        <div className="flex items-center gap-2 mb-1">
          <Wallet size={18} className="text-primary-foreground opacity-80" />
          <span className="text-primary-foreground opacity-80 text-sm font-semibold">Saldo atual</span>
        </div>
        <div className="flex items-end gap-2 mb-4">
          <span className="text-primary-foreground font-black" style={{ fontSize: '48px', lineHeight: 1 }}>
            {mockUser.points}
          </span>
          <span className="text-primary-foreground opacity-70 text-lg font-bold mb-2">pts</span>
        </div>

        <div className="flex gap-4">
          <div>
            <p className="text-primary-foreground opacity-70 text-xs font-medium">Total ganho</p>
            <p className="text-primary-foreground font-black text-base">{totalEarned} pts</p>
          </div>
          <div className="w-px bg-primary-foreground opacity-20" />
          <div>
            <p className="text-primary-foreground opacity-70 text-xs font-medium">Total usado</p>
            <p className="text-primary-foreground font-black text-base">{totalSpent} pts</p>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="mx-5 mt-4 grid grid-cols-2 gap-3">
        <button
          onClick={() => navigate('/loja')}
          className="bg-card rounded-2xl p-4 border border-border flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center">
            <ShoppingBag size={20} className="text-primary" />
          </div>
          <div className="text-left">
            <p className="text-foreground font-bold text-sm">Ir à Loja</p>
            <p className="text-muted-foreground text-xs">Trocar pontos</p>
          </div>
        </button>
        <div className="bg-card rounded-2xl p-4 border border-border">
          <div className="flex items-center gap-2 mb-1">
            <Zap size={16} className="text-primary" />
            <span className="text-muted-foreground text-xs font-semibold">XP Total</span>
          </div>
          <p className="text-foreground font-black text-xl">{mockUser.xp}</p>
          <p className="text-muted-foreground text-xs">nível {mockUser.level}</p>
        </div>
      </div>

      {/* How to earn */}
      <div className="mx-5 mt-4 bg-card rounded-3xl p-4 border border-border">
        <h3 className="text-sm font-black text-foreground mb-3">Como ganhar pontos</h3>
        <div className="space-y-2">
          {[
            { action: 'Treino concluído', pts: '+23', icon: TrendingUp },
            { action: 'Registro alimentar', pts: '+2', icon: TrendingUp },
            { action: 'Meta proteica', pts: '+5', icon: TrendingUp },
            { action: 'Missão semanal', pts: '+20', icon: Star },
            { action: 'Missão mensal', pts: '+80', icon: Star },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.action} className="flex items-center justify-between py-1">
                <div className="flex items-center gap-2">
                  <Icon size={14} className="text-primary" />
                  <span className="text-foreground text-sm font-medium">{item.action}</span>
                </div>
                <span className="text-primary font-black text-sm">{item.pts}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Transaction history */}
      <div className="px-5 mt-5 mb-6">
        <h3 className="text-sm font-black text-foreground mb-3">Histórico</h3>
        <div className="space-y-2.5">
          {pointsHistory.map((item, i) => (
            <div key={i} className="bg-card rounded-2xl p-4 border border-border flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  item.type === 'earn' ? 'bg-primary bg-opacity-15' : 'bg-destructive bg-opacity-15'
                }`}
              >
                {item.type === 'earn' ? (
                  <ArrowUpRight size={18} className="text-primary" />
                ) : (
                  <ArrowDownLeft size={18} className="text-destructive" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-foreground font-bold text-sm">{item.action}</p>
                <p className="text-muted-foreground text-xs">{item.date}</p>
              </div>
              <span
                className={`font-black text-base ${
                  item.type === 'earn' ? 'text-primary' : 'text-destructive'
                }`}
              >
                {item.type === 'earn' ? '+' : ''}{item.points}
              </span>
            </div>
          ))}
        </div>
      </div>
    </MobileLayout>
  );
}
