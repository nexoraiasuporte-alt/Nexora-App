import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Dumbbell,
  Target,
  Wallet,
  Trophy,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  Edit3,
  Crown,
} from 'lucide-react';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { mockUser, getLevelColor } from '@/lib/nexora-data';
import { toast } from 'sonner';

export default function Perfil() {
  const navigate = useNavigate();

  const stats = [
    { label: 'Treinos', value: '8', icon: Dumbbell },
    { label: 'Missões', value: '12', icon: Target },
    { label: 'Pontos', value: mockUser.points.toString(), icon: Wallet },
    { label: 'Sequência', value: `${mockUser.streak}d`, icon: Trophy },
  ];

  const menuItems = [
    {
      section: 'Conta',
      items: [
        { label: 'Editar Perfil', icon: Edit3, action: () => toast('Em breve!') },
        { label: 'Notificações', icon: Bell, action: () => toast('Em breve!') },
        { label: 'Privacidade', icon: Shield, action: () => toast('Em breve!') },
      ],
    },
    {
      section: 'Plano',
      items: [
        { label: 'Meu Plano: Pro', icon: Crown, action: () => navigate('/planos'), highlight: true },
      ],
    },
    {
      section: 'Suporte',
      items: [
        { label: 'Central de Ajuda', icon: HelpCircle, action: () => toast('Em breve!') },
        { label: 'Sair', icon: LogOut, action: () => navigate('/'), danger: true },
      ],
    },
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
        <h1 className="text-lg font-black text-foreground">Perfil</h1>
      </div>

      {/* Profile card */}
      <div className="mx-5 mt-4 bg-card rounded-3xl p-5 border border-border">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div
              className="w-20 h-20 rounded-3xl flex items-center justify-center text-2xl font-black text-primary-foreground"
              style={{ backgroundColor: getLevelColor(mockUser.level) + '30', border: `2px solid ${getLevelColor(mockUser.level)}` }}
            >
              <span className="text-foreground font-black text-xl">{mockUser.avatar}</span>
            </div>
            <div
              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-card flex items-center justify-center"
              style={{ backgroundColor: getLevelColor(mockUser.level) }}
            >
              <Star size={12} fill="#111" color="#111" />
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-foreground font-black text-xl">{mockUser.name}</h2>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="font-bold text-sm" style={{ color: getLevelColor(mockUser.level) }}>
                {mockUser.level}
              </span>
              <span className="text-muted-foreground text-xs">·</span>
              <span className="text-muted-foreground text-xs">{mockUser.plan}</span>
            </div>
            <p className="text-muted-foreground text-xs mt-0.5">Objetivo: {mockUser.goal}</p>
          </div>

          <button className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center">
            <Edit3 size={16} className="text-foreground" />
          </button>
        </div>

        {/* Body stats */}
        <div className="flex gap-4 mt-4 pt-4 border-t border-border">
          {[
            { label: 'Peso', value: `${mockUser.weight}kg` },
            { label: 'Altura', value: `${mockUser.height}cm` },
            { label: 'Idade', value: `${mockUser.age} anos` },
            { label: 'IMC', value: '24.6' },
          ].map((s) => (
            <div key={s.label} className="flex-1 text-center">
              <p className="text-foreground font-black text-base">{s.value}</p>
              <p className="text-muted-foreground text-xs">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="mx-5 mt-4 grid grid-cols-4 gap-2">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-card rounded-2xl p-3 border border-border text-center">
              <Icon size={16} className="text-primary mx-auto mb-1" />
              <p className="text-foreground font-black text-base">{s.value}</p>
              <p className="text-muted-foreground text-xs">{s.label}</p>
            </div>
          );
        })}
      </div>

      {/* Menu */}
      <div className="px-5 mt-5 mb-6 space-y-4">
        {menuItems.map((section) => (
          <div key={section.section}>
            <p className="text-muted-foreground text-xs font-bold uppercase tracking-wider mb-2 ml-1">
              {section.section}
            </p>
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              {section.items.map((item, i) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    onClick={item.action}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 ${
                      i < section.items.length - 1 ? 'border-b border-border' : ''
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        (item as { danger?: boolean }).danger
                          ? 'bg-destructive bg-opacity-15'
                          : (item as { highlight?: boolean }).highlight
                          ? 'bg-primary bg-opacity-15'
                          : 'bg-secondary'
                      }`}
                    >
                      <Icon
                        size={18}
                        className={
                          (item as { danger?: boolean }).danger
                            ? 'text-destructive'
                            : (item as { highlight?: boolean }).highlight
                            ? 'text-primary'
                            : 'text-muted-foreground'
                        }
                      />
                    </div>
                    <span
                      className={`flex-1 text-left font-semibold text-sm ${
                        (item as { danger?: boolean }).danger ? 'text-destructive' : 'text-foreground'
                      }`}
                    >
                      {item.label}
                    </span>
                    <ChevronRight size={16} className="text-muted-foreground" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </MobileLayout>
  );
}
