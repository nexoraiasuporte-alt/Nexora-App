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
  X,
  Check,
} from 'lucide-react';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { mockUser, getLevelColor, getXpForLevel, getXpMin } from '@/lib/nexora-data';
import { toast } from 'sonner';

const OBJETIVOS = [
  'Hipertrofia',
  'Emagrecimento',
  'Resistência',
  'Força',
  'Condicionamento',
  'Saúde Geral',
];

const NIVEIS_FISICOS = [
  'Iniciante',
  'Intermediário',
  'Avançado',
  'Atleta',
];

interface ProfileData {
  age: number;
  weight: number;
  height: number;
  goal: string;
  fitnessLevel: string;
}

// Stats com cores vibrantes
const statConfig = [
  { key: 'treinos', label: 'Treinos', icon: Dumbbell, color: 'oklch(0.62 0.22 252)', bg: 'oklch(0.62 0.22 252 / 0.12)' },
  { key: 'pontos', label: 'Pontos', icon: Wallet, color: 'oklch(0.70 0.18 180)', bg: 'oklch(0.70 0.18 180 / 0.12)' },
  { key: 'xp', label: 'XP', icon: Zap, color: 'oklch(0.72 0.20 60)', bg: 'oklch(0.72 0.20 60 / 0.12)' },
  { key: 'sequencia', label: 'Sequência', icon: Flame, color: 'oklch(0.60 0.22 20)', bg: 'oklch(0.60 0.22 20 / 0.12)' },
];

export default function Perfil() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);

  const [profileData, setProfileData] = useState<ProfileData>({
    age: mockUser.age,
    weight: mockUser.weight,
    height: mockUser.height,
    goal: mockUser.goal,
    fitnessLevel: 'Intermediário',
  });

  const [editForm, setEditForm] = useState<ProfileData>({ ...profileData });

  const xpMax = getXpForLevel(mockUser.level);
  const xpMin = getXpMin(mockUser.level);
  const xpProgress = ((mockUser.xp - xpMin) / (xpMax - xpMin)) * 100;
  const levelColor = getLevelColor(mockUser.level);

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

  const openEditModal = () => {
    setEditForm({ ...profileData });
    setEditModalOpen(true);
  };

  const handleSave = () => {
    if (editForm.age < 10 || editForm.age > 100) { toast.error('Idade inválida.'); return; }
    if (editForm.weight < 30 || editForm.weight > 300) { toast.error('Peso inválido.'); return; }
    if (editForm.height < 100 || editForm.height > 250) { toast.error('Altura inválida.'); return; }
    setProfileData({ ...editForm });
    setEditModalOpen(false);
    toast.success('Perfil atualizado com sucesso!');
  };

  const menuItems = [
    { label: 'Editar Perfil', icon: Pencil, action: openEditModal, color: 'oklch(0.62 0.22 252)', bg: 'oklch(0.62 0.22 252 / 0.12)' },
    { label: 'Notificações', icon: Bell, action: () => navigate('/notificacoes'), color: 'oklch(0.72 0.20 60)', bg: 'oklch(0.72 0.20 60 / 0.12)' },
    { label: 'Privacidade', icon: Shield, action: () => navigate('/privacidade'), color: 'oklch(0.70 0.18 180)', bg: 'oklch(0.70 0.18 180 / 0.12)' },
    { label: 'Suporte', icon: HelpCircle, action: () => navigate('/suporte'), color: 'oklch(0.55 0.22 298)', bg: 'oklch(0.55 0.22 298 / 0.12)' },
  ];

  const statsValues: Record<string, string> = {
    treinos: '8',
    pontos: String(mockUser.points),
    xp: String(mockUser.xp),
    sequencia: String(mockUser.streak),
  };

  return (
    <MobileLayout>
      <div className="pb-6">

        {/* ── Avatar section ── */}
        <div className="flex flex-col items-center pt-10 pb-4 px-5">
          <div className="relative mb-4">
            {/* Glow ring */}
            <div
              className="absolute -inset-2 rounded-full"
              style={{ background: `${levelColor}20`, filter: 'blur(8px)' }}
            />
            <div
              className="relative rounded-full overflow-hidden flex items-center justify-center"
              style={{
                width: '96px',
                height: '96px',
                border: `3px solid ${levelColor}`,
                boxShadow: `0 0 16px ${levelColor}50`,
                background: 'oklch(0.16 0.015 264)',
              }}
            >
              {profilePhoto ? (
                <img src={profilePhoto} alt="Foto de perfil" className="w-full h-full object-cover" />
              ) : (
                <span className="text-3xl font-black text-foreground">
                  {mockUser.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </span>
              )}
            </div>

            {/* Camera button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full flex items-center justify-center border-2 border-background"
              style={{ background: 'oklch(0.62 0.22 252)', boxShadow: '0 0 8px oklch(0.62 0.22 252 / 0.5)' }}
            >
              <Camera size={14} style={{ color: 'oklch(0.97 0 0)' }} />
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
          </div>

          {/* Name & email */}
          <h2 className="text-xl font-black text-foreground">{mockUser.name}</h2>
          <p className="text-muted-foreground text-sm mt-0.5">rafael.silva@gmail.com</p>

          {/* Level card */}
          <div
            className="mt-4 w-full rounded-2xl p-4 text-center"
            style={{
              background: `${levelColor}0D`,
              border: `1px solid ${levelColor}35`,
              boxShadow: `0 0 16px ${levelColor}15`,
            }}
          >
            <p className="text-2xl font-black" style={{ color: levelColor, textShadow: `0 0 12px ${levelColor}60` }}>
              {mockUser.level}
            </p>
            <p className="text-sm mt-0.5 font-bold" style={{ color: `${levelColor}CC` }}>{mockUser.xp} XP</p>
            <div className="mt-3 h-2.5 rounded-full overflow-hidden" style={{ background: 'oklch(0.16 0.015 264)' }}>
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${xpProgress}%`,
                  background: levelColor,
                  boxShadow: `0 0 8px ${levelColor}80`,
                }}
              />
            </div>
            <p className="text-muted-foreground text-xs mt-1.5">
              {mockUser.xp} / {xpMax} XP para o próximo nível
            </p>
          </div>
        </div>

        {/* ── Estatísticas ── */}
        <div className="px-5 mb-5">
          <h3 className="text-base font-black text-foreground mb-3">Estatísticas</h3>
          <div className="grid grid-cols-2 gap-3">
            {statConfig.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="rounded-2xl p-4 flex flex-col items-center gap-2"
                  style={{ background: s.bg, border: `1px solid ${s.color}25` }}
                >
                  <Icon size={22} style={{ color: s.color, filter: `drop-shadow(0 0 4px ${s.color}80)` }} />
                  <p className="text-xs font-semibold" style={{ color: 'oklch(0.50 0.02 264)' }}>{s.label}</p>
                  <p className="text-2xl font-black" style={{ color: s.color }}>{statsValues[s.key]}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Informações Pessoais ── */}
        <div className="px-5 mb-5">
          <h3 className="text-base font-black text-foreground mb-3">Informações Pessoais</h3>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: 'oklch(0.11 0.012 264)', border: '1px solid oklch(0.62 0.22 252 / 0.12)' }}
          >
            {[
              { label: 'Idade', value: `${profileData.age} anos` },
              { label: 'Peso', value: `${profileData.weight} kg` },
              { label: 'Altura', value: `${profileData.height} cm` },
              { label: 'Objetivo', value: profileData.goal },
              { label: 'Nível Físico', value: profileData.fitnessLevel },
              { label: 'Plano', value: mockUser.plan },
            ].map((item, i, arr) => (
              <div
                key={item.label}
                className={`flex items-center justify-between px-4 py-3.5 ${i < arr.length - 1 ? 'border-b border-border' : ''}`}
              >
                <span className="text-foreground text-sm font-medium">{item.label}</span>
                <span
                  className="text-sm font-bold px-3 py-0.5 rounded-full"
                  style={{ color: 'oklch(0.80 0.18 252)', background: 'oklch(0.62 0.22 252 / 0.10)' }}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Configurações ── */}
        <div className="px-5 mb-5">
          <h3 className="text-base font-black text-foreground mb-3">Configurações</h3>
          <div className="rounded-2xl overflow-hidden" style={{ background: 'oklch(0.11 0.012 264)', border: '1px solid oklch(0.20 0.018 264)' }}>
            {menuItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={item.action}
                  className={`w-full flex items-center gap-3 px-4 py-4 transition-all active:bg-secondary ${i < menuItems.length - 1 ? 'border-b border-border' : ''}`}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: item.bg }}
                  >
                    <Icon size={18} style={{ color: item.color }} />
                  </div>
                  <span className="flex-1 text-left font-semibold text-sm text-foreground">{item.label}</span>
                  <ChevronRight size={16} className="text-muted-foreground" />
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Sair da Conta ── */}
        <div className="px-5">
          <button
            onClick={() => navigate('/')}
            className="w-full h-14 rounded-2xl font-bold text-base flex items-center justify-center gap-2"
            style={{ background: 'oklch(0.58 0.22 27)', color: 'oklch(0.97 0 0)', boxShadow: '0 0 14px oklch(0.58 0.22 27 / 0.3)' }}
          >
            <LogOut size={18} />
            Sair da Conta
          </button>
        </div>

        {/* ── Plano atual ── */}
        <div className="px-5 mt-4">
          <button
            onClick={() => navigate('/planos')}
            className="w-full rounded-2xl p-4 flex items-center justify-between"
            style={{ background: 'oklch(0.62 0.22 252 / 0.08)', border: '1px solid oklch(0.62 0.22 252 / 0.25)' }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'oklch(0.62 0.22 252 / 0.18)', boxShadow: '0 0 8px oklch(0.62 0.22 252 / 0.3)' }}
              >
                <Star size={18} style={{ color: 'oklch(0.80 0.22 252)' }} fill="currentColor" />
              </div>
              <div className="text-left">
                <p className="font-bold text-sm text-foreground">Plano {mockUser.plan}</p>
                <p className="text-muted-foreground text-xs">Ver todos os planos</p>
              </div>
            </div>
            <ChevronRight size={16} className="text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* ── Modal de Edição ── */}
      {editModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div className="absolute inset-0 bg-background/80" onClick={() => setEditModalOpen(false)} />
          <div
            className="relative w-full max-w-md rounded-t-3xl overflow-hidden"
            style={{ maxHeight: '90vh', background: 'oklch(0.11 0.012 264)', border: '1px solid oklch(0.62 0.22 252 / 0.2)' }}
          >
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full" style={{ background: 'oklch(0.62 0.22 252 / 0.4)' }} />
            </div>
            <div className="flex items-center justify-between px-5 py-3 border-b border-border">
              <h2 className="text-lg font-black text-foreground">Editar Perfil</h2>
              <button onClick={() => setEditModalOpen(false)} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                <X size={16} className="text-muted-foreground" />
              </button>
            </div>

            <div className="overflow-y-auto px-5 py-4 space-y-5" style={{ maxHeight: 'calc(90vh - 130px)' }}>
              {/* Idade */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Idade</label>
                <div className="flex items-center gap-3">
                  <button onClick={() => setEditForm(f => ({ ...f, age: Math.max(10, f.age - 1) }))} className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground font-bold text-lg">−</button>
                  <div className="flex-1 rounded-xl px-4 py-2.5 text-center" style={{ background: 'oklch(0.16 0.015 264)' }}>
                    <span className="text-foreground font-black text-xl">{editForm.age}</span>
                    <span className="text-muted-foreground text-sm ml-1">anos</span>
                  </div>
                  <button onClick={() => setEditForm(f => ({ ...f, age: Math.min(100, f.age + 1) }))} className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground font-bold text-lg">+</button>
                </div>
              </div>
              {/* Peso */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Peso</label>
                <div className="flex items-center gap-3">
                  <button onClick={() => setEditForm(f => ({ ...f, weight: Math.max(30, parseFloat((f.weight - 0.5).toFixed(1))) }))} className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground font-bold text-lg">−</button>
                  <div className="flex-1 rounded-xl px-4 py-2.5 text-center" style={{ background: 'oklch(0.16 0.015 264)' }}>
                    <span className="text-foreground font-black text-xl">{editForm.weight}</span>
                    <span className="text-muted-foreground text-sm ml-1">kg</span>
                  </div>
                  <button onClick={() => setEditForm(f => ({ ...f, weight: Math.min(300, parseFloat((f.weight + 0.5).toFixed(1))) }))} className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground font-bold text-lg">+</button>
                </div>
              </div>
              {/* Altura */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Altura</label>
                <div className="flex items-center gap-3">
                  <button onClick={() => setEditForm(f => ({ ...f, height: Math.max(100, f.height - 1) }))} className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground font-bold text-lg">−</button>
                  <div className="flex-1 rounded-xl px-4 py-2.5 text-center" style={{ background: 'oklch(0.16 0.015 264)' }}>
                    <span className="text-foreground font-black text-xl">{editForm.height}</span>
                    <span className="text-muted-foreground text-sm ml-1">cm</span>
                  </div>
                  <button onClick={() => setEditForm(f => ({ ...f, height: Math.min(250, f.height + 1) }))} className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground font-bold text-lg">+</button>
                </div>
              </div>
              {/* Objetivo */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Objetivo</label>
                <div className="grid grid-cols-2 gap-2">
                  {OBJETIVOS.map((obj) => (
                    <button
                      key={obj}
                      onClick={() => setEditForm(f => ({ ...f, goal: obj }))}
                      className="px-3 py-2.5 rounded-xl text-sm font-semibold border transition-all"
                      style={editForm.goal === obj
                        ? { background: 'oklch(0.62 0.22 252)', color: 'oklch(0.97 0 0)', borderColor: 'oklch(0.62 0.22 252)', boxShadow: '0 0 8px oklch(0.62 0.22 252 / 0.35)' }
                        : { background: 'oklch(0.16 0.015 264)', color: 'oklch(0.55 0.02 264)', borderColor: 'oklch(0.20 0.018 264)' }}
                    >
                      {obj}
                    </button>
                  ))}
                </div>
              </div>
              {/* Nível Físico */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Nível Físico</label>
                <div className="grid grid-cols-2 gap-2">
                  {NIVEIS_FISICOS.map((nivel) => (
                    <button
                      key={nivel}
                      onClick={() => setEditForm(f => ({ ...f, fitnessLevel: nivel }))}
                      className="px-3 py-2.5 rounded-xl text-sm font-semibold border transition-all"
                      style={editForm.fitnessLevel === nivel
                        ? { background: 'oklch(0.62 0.22 252)', color: 'oklch(0.97 0 0)', borderColor: 'oklch(0.62 0.22 252)', boxShadow: '0 0 8px oklch(0.62 0.22 252 / 0.35)' }
                        : { background: 'oklch(0.16 0.015 264)', color: 'oklch(0.55 0.02 264)', borderColor: 'oklch(0.20 0.018 264)' }}
                    >
                      {nivel}
                    </button>
                  ))}
                </div>
              </div>
              <div className="h-2" />
            </div>

            <div className="px-5 py-4 border-t border-border">
              <button
                onClick={handleSave}
                className="w-full h-12 rounded-2xl font-bold text-base flex items-center justify-center gap-2"
                style={{ background: 'oklch(0.62 0.22 252)', color: 'oklch(0.97 0 0)', boxShadow: '0 0 14px oklch(0.62 0.22 252 / 0.35)' }}
              >
                <Check size={18} />
                Salvar Alterações
              </button>
            </div>
          </div>
        </div>
      )}
    </MobileLayout>
  );
}
