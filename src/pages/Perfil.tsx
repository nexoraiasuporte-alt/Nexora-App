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
    if (editForm.age < 10 || editForm.age > 100) {
      toast.error('Idade inválida. Digite um valor entre 10 e 100.');
      return;
    }
    if (editForm.weight < 30 || editForm.weight > 300) {
      toast.error('Peso inválido. Digite um valor entre 30 e 300 kg.');
      return;
    }
    if (editForm.height < 100 || editForm.height > 250) {
      toast.error('Altura inválida. Digite um valor entre 100 e 250 cm.');
      return;
    }
    setProfileData({ ...editForm });
    setEditModalOpen(false);
    toast.success('Perfil atualizado com sucesso!');
  };

  const menuItems = [
    { label: 'Editar Perfil', icon: Pencil, action: openEditModal },
    { label: 'Notificações', icon: Bell, action: () => navigate('/notificacoes') },
    { label: 'Privacidade', icon: Shield, action: () => navigate('/privacidade') },
    { label: 'Suporte', icon: HelpCircle, action: () => navigate('/suporte') },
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
              { label: 'Idade', value: `${profileData.age} anos` },
              { label: 'Peso', value: `${profileData.weight} kg` },
              { label: 'Altura', value: `${profileData.height} cm` },
              { label: 'Objetivo', value: profileData.goal },
              { label: 'Nível Físico', value: profileData.fitnessLevel },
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

      {/* Modal de Edição de Perfil */}
      {editModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-background/80"
            onClick={() => setEditModalOpen(false)}
          />

          {/* Sheet */}
          <div className="relative w-full max-w-md bg-card border border-border rounded-t-3xl overflow-hidden"
            style={{ maxHeight: '90vh' }}>
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-border" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-border">
              <h2 className="text-lg font-black text-foreground">Editar Perfil</h2>
              <button
                onClick={() => setEditModalOpen(false)}
                className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center"
              >
                <X size={16} className="text-muted-foreground" />
              </button>
            </div>

            {/* Content */}
            <div className="overflow-y-auto px-5 py-4 space-y-5" style={{ maxHeight: 'calc(90vh - 130px)' }}>

              {/* Idade */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Idade</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setEditForm(f => ({ ...f, age: Math.max(10, f.age - 1) }))}
                    className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground font-bold text-lg"
                  >
                    −
                  </button>
                  <div className="flex-1 bg-secondary rounded-xl px-4 py-2.5 text-center">
                    <span className="text-foreground font-black text-xl">{editForm.age}</span>
                    <span className="text-muted-foreground text-sm ml-1">anos</span>
                  </div>
                  <button
                    onClick={() => setEditForm(f => ({ ...f, age: Math.min(100, f.age + 1) }))}
                    className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground font-bold text-lg"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Peso */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Peso</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setEditForm(f => ({ ...f, weight: Math.max(30, parseFloat((f.weight - 0.5).toFixed(1))) }))}
                    className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground font-bold text-lg"
                  >
                    −
                  </button>
                  <div className="flex-1 bg-secondary rounded-xl px-4 py-2.5 text-center">
                    <span className="text-foreground font-black text-xl">{editForm.weight}</span>
                    <span className="text-muted-foreground text-sm ml-1">kg</span>
                  </div>
                  <button
                    onClick={() => setEditForm(f => ({ ...f, weight: Math.min(300, parseFloat((f.weight + 0.5).toFixed(1))) }))}
                    className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground font-bold text-lg"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Altura */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Altura</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setEditForm(f => ({ ...f, height: Math.max(100, f.height - 1) }))}
                    className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground font-bold text-lg"
                  >
                    −
                  </button>
                  <div className="flex-1 bg-secondary rounded-xl px-4 py-2.5 text-center">
                    <span className="text-foreground font-black text-xl">{editForm.height}</span>
                    <span className="text-muted-foreground text-sm ml-1">cm</span>
                  </div>
                  <button
                    onClick={() => setEditForm(f => ({ ...f, height: Math.min(250, f.height + 1) }))}
                    className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground font-bold text-lg"
                  >
                    +
                  </button>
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
                      className={`px-3 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                        editForm.goal === obj
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-secondary text-muted-foreground border-border'
                      }`}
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
                      className={`px-3 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                        editForm.fitnessLevel === nivel
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-secondary text-muted-foreground border-border'
                      }`}
                    >
                      {nivel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Spacer para o botão fixo */}
              <div className="h-2" />
            </div>

            {/* Footer fixo com botão salvar */}
            <div className="px-5 py-4 border-t border-border bg-card">
              <button
                onClick={handleSave}
                className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-bold text-base flex items-center justify-center gap-2"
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
