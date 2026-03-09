import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  Star,
  Dumbbell,
  Flame,
  Pencil,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  Camera,
  Zap,
  Wallet,
} from 'lucide-react';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { mockUser, getLevelColor, getXpForLevel, getXpMin } from '@/lib/nexora-data';
import { toast } from 'sonner';

export default function Perfil() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);

  const xpMax = getXpForLevel(mockUser.level);
  const xpMin = getXpMin(mockUser.level);
  const xpProgress = ((mockUser.xp - xpMin) / (xpMax - xpMin)) * 100;

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setProfilePhoto(ev.target?.result as string);
      toast.success('Foto de perfil atualizada!');
    };
    reader.readAsDataURL(file);
  };

  const menuItems = [
    { label: 'Editar Perfil', icon: Pencil, action: () => toast('Em breve!') },
    { label: 'Notificações', icon: Bell, action: () => toast('Em breve!') },
    { label: 'Privacidade', icon: Shield, action: () => toast('Em breve!') },
    { label: 'Suporte', icon: HelpCircle, action: () => toast('Em breve!') },
  ];

  return (
    <MobileLayout>
      <div className="pb-6">
        {/* Avatar section */}
        <div className="flex flex-col items-center pt-10 pb-4 px-5">
          <div className="relative mb-4">
            {/* Avatar circle */}
            <div
              className="rounded-full overflow-hidden flex items-center justify-center bg-secondary border-4"
              style={{
                width: '96px',
                height: '96px',
                borderColor: getLevelColor(mockUser.level),
              }}
            >
              {profilePhoto ? (
                <img
                  src={profilePhoto}
                  alt="Foto de perfil"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-full bg-muted">
                  <span className="text-3xl font-black text-foreground">
                    {mockUser.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                  </span>
                </div>
              )}
            </div>

            {/* Camera button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center border-2 border-background shadow-md"
            >
              <Camera size={14} className="text-primary-foreground" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoChange}
            />
          </div>

          {/* Name & email */}
          <h2 className="text-xl font-black text-foreground">{mockUser.name}</h2>
          <p className="text-muted-foreground text-sm mt-0.5">rafael.silva@gmail.com</p>

          {/* Level badge */}
          <div className="mt-4 w-full bg-card rounded-2xl border border-border p-4 text-center">
            <p
              className="text-2xl font-black"
              style={{ color: getLevelColor(mockUser.level) }}
            >
              {mockUser.level}
            </p>
            <p className="text-muted-foreground text-sm mt-0.5">{mockUser.xp} XP</p>
            <div className="mt-3 h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${xpProgress}%`,
                  backgroundColor: getLevelColor(mockUser.level),
                }}
              />
            </div>
            <p className="text-muted-foreground text-xs mt-1">
              {mockUser.xp} / {xpMax} XP para o próximo nível
            </p>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="px-5 mb-5">
          <h3 className="text-base font-black text-foreground mb-3">Estatísticas</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Treinos', value: '8', icon: Dumbbell, color: 'text-primary' },
              { label: 'Pontos', value: String(mockUser.points), icon: Wallet, color: 'text-chart-4' },
              { label: 'XP', value: String(mockUser.xp), icon: Zap, color: 'text-chart-2' },
              { label: 'Sequência', value: `${mockUser.streak}`, icon: Flame, color: 'text-chart-5' },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="bg-card rounded-2xl border border-border p-4 flex flex-col items-center gap-2"
                >
                  <Icon size={22} className={s.color} />
                  <p className="text-xs text-muted-foreground font-semibold">{s.label}</p>
                  <p className="text-2xl font-black text-foreground">{s.value}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Informações Pessoais */}
        <div className="px-5 mb-5">
          <h3 className="text-base font-black text-foreground mb-3">Informações Pessoais</h3>
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            {[
              { label: 'Idade', value: `${mockUser.age} anos` },
              { label: 'Peso', value: `${mockUser.weight} kg` },
              { label: 'Altura', value: `${mockUser.height} cm` },
              { label: 'Objetivo', value: mockUser.goal },
              { label: 'Nível Físico', value: 'Intermediário' },
              { label: 'Plano', value: mockUser.plan },
            ].map((item, i, arr) => (
              <div
                key={item.label}
                className={`flex items-center justify-between px-4 py-3.5 ${
                  i < arr.length - 1 ? 'border-b border-border' : ''
                }`}
              >
                <span className="text-foreground text-sm font-medium">{item.label}</span>
                <span className="text-muted-foreground text-sm font-semibold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Configurações */}
        <div className="px-5 mb-5">
          <h3 className="text-base font-black text-foreground mb-3">Configurações</h3>
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            {menuItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={item.action}
                  className={`w-full flex items-center gap-3 px-4 py-4 ${
                    i < menuItems.length - 1 ? 'border-b border-border' : ''
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center">
                    <Icon size={18} className="text-muted-foreground" />
                  </div>
                  <span className="flex-1 text-left font-semibold text-sm text-foreground">
                    {item.label}
                  </span>
                  <ChevronRight size={16} className="text-muted-foreground" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Sair da Conta */}
        <div className="px-5">
          <button
            onClick={() => navigate('/')}
            className="w-full h-14 rounded-2xl bg-destructive text-white font-bold text-base flex items-center justify-center gap-2"
          >
            <LogOut size={18} />
            Sair da Conta
          </button>
        </div>

        {/* Plano atual badge */}
        <div className="px-5 mt-4">
          <button
            onClick={() => navigate('/planos')}
            className="w-full bg-card border border-primary border-opacity-40 rounded-2xl p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary bg-opacity-15 flex items-center justify-center">
                <Star size={18} className="text-primary" fill="currentColor" />
              </div>
              <div className="text-left">
                <p className="text-foreground font-bold text-sm">Plano {mockUser.plan}</p>
                <p className="text-muted-foreground text-xs">Ver todos os planos</p>
              </div>
            </div>
            <ChevronRight size={16} className="text-muted-foreground" />
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}
