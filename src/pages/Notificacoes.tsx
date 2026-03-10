import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Dumbbell,
  Bot,
  Zap,
  Wallet,
  Bell,
  BellOff,
  CheckCheck,
  Trash2,
} from 'lucide-react';
import { MobileLayout, PageHeader } from '@/components/nexora/MobileLayout';
import { toast } from 'sonner';

type NotifType = 'treino' | 'coach' | 'xp' | 'pontos';

interface Notificacao {
  id: string;
  type: NotifType;
  title: string;
  description: string;
  time: string;
  read: boolean;
}

const NOTIFICACOES_INICIAIS: Notificacao[] = [
  {
    id: '1',
    type: 'treino',
    title: 'Treino de hoje disponível!',
    description: 'Peito + Tríceps está pronto para você. Vamos lá? 💪',
    time: 'Agora',
    read: false,
  },
  {
    id: '2',
    type: 'xp',
    title: '+35 XP conquistados!',
    description: 'Você completou o treino de ontem e ganhou 35 XP. Continue assim!',
    time: '1h atrás',
    read: false,
  },
  {
    id: '3',
    type: 'pontos',
    title: '+23 pontos na carteira',
    description: 'Treino concluído! Seus pontos foram adicionados à carteira.',
    time: '1h atrás',
    read: false,
  },
  {
    id: '4',
    type: 'coach',
    title: 'Mensagem do seu Coach',
    description: 'Rafael, sua sequência de 12 dias está incrível! Mantenha o foco esta semana.',
    time: '3h atrás',
    read: false,
  },
  {
    id: '5',
    type: 'xp',
    title: '+5 XP — Meta proteica batida!',
    description: 'Você atingiu sua meta de proteína hoje. +5 XP adicionados.',
    time: 'Ontem',
    read: true,
  },
  {
    id: '6',
    type: 'pontos',
    title: '+20 pontos — Missão concluída!',
    description: 'Parabéns! Você completou a missão "Guerreiro Semanal".',
    time: 'Ontem',
    read: true,
  },
  {
    id: '7',
    type: 'coach',
    title: 'Dica do Coach',
    description: 'Lembre-se de hidratar bem antes e depois dos treinos. Mínimo 2L de água por dia.',
    time: '2 dias atrás',
    read: true,
  },
  {
    id: '8',
    type: 'treino',
    title: 'Treino de costas amanhã',
    description: 'Prepare-se! Costas + Bíceps está programado para amanhã às 7h.',
    time: '2 dias atrás',
    read: true,
  },
  {
    id: '9',
    type: 'xp',
    title: '+40 XP — Missão semanal!',
    description: 'Sua missão "Sequência Perfeita" rendeu 40 XP. Você subiu no ranking!',
    time: '3 dias atrás',
    read: true,
  },
  {
    id: '10',
    type: 'pontos',
    title: '+2 pontos — Registro alimentar',
    description: 'Você registrou todas as refeições de hoje. +2 pontos!',
    time: '3 dias atrás',
    read: true,
  },
];

const typeConfig: Record<NotifType, { icon: typeof Bell; color: string; bg: string }> = {
  treino: {
    icon: Dumbbell,
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  coach: {
    icon: Bot,
    color: 'text-chart-2',
    bg: 'bg-chart-2/10',
  },
  xp: {
    icon: Zap,
    color: 'text-chart-3',
    bg: 'bg-chart-3/10',
  },
  pontos: {
    icon: Wallet,
    color: 'text-chart-4',
    bg: 'bg-chart-4/10',
  },
};

type FilterType = 'todas' | NotifType;

export default function Notificacoes() {
  const navigate = useNavigate();
  const [notifs, setNotifs] = useState<Notificacao[]>(NOTIFICACOES_INICIAIS);
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [filter, setFilter] = useState<FilterType>('todas');

  const unreadCount = notifs.filter((n) => !n.read).length;

  const filtered = filter === 'todas' ? notifs : notifs.filter((n) => n.type === filter);

  const markAllRead = () => {
    setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success('Todas as notificações marcadas como lidas');
  };

  const clearAll = () => {
    setNotifs([]);
    toast.success('Notificações limpas');
  };

  const markRead = (id: string) => {
    setNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const deleteNotif = (id: string) => {
    setNotifs((prev) => prev.filter((n) => n.id !== id));
  };

  const toggleNotifs = () => {
    const next = !notifEnabled;
    setNotifEnabled(next);
    toast.success(next ? 'Notificações ativadas!' : 'Notificações desativadas');
  };

  const filterTabs: { key: FilterType; label: string }[] = [
    { key: 'todas', label: 'Todas' },
    { key: 'treino', label: 'Treinos' },
    { key: 'coach', label: 'Coach' },
    { key: 'xp', label: 'XP' },
    { key: 'pontos', label: 'Pontos' },
  ];

  return (
    <MobileLayout>
      <PageHeader
        title="Notificações"
        subtitle={unreadCount > 0 ? `${unreadCount} não lidas` : 'Tudo em dia!'}
        onBack={() => navigate(-1)}
        right={
          unreadCount > 0 ? (
            <button
              onClick={markAllRead}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-secondary text-xs font-bold text-muted-foreground"
            >
              <CheckCheck size={13} />
              Ler todas
            </button>
          ) : undefined
        }
      />

      {/* Toggle de notificações */}
      <div className="mx-5 mt-4 mb-3 bg-card border border-border rounded-2xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              notifEnabled ? 'bg-primary/10' : 'bg-secondary'
            }`}
          >
            {notifEnabled ? (
              <Bell size={18} className="text-primary" />
            ) : (
              <BellOff size={18} className="text-muted-foreground" />
            )}
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">Notificações</p>
            <p className="text-xs text-muted-foreground">
              {notifEnabled ? 'Ativadas — você recebe alertas' : 'Desativadas'}
            </p>
          </div>
        </div>

        {/* Toggle switch */}
        <button
          onClick={toggleNotifs}
          className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
            notifEnabled ? 'bg-primary' : 'bg-secondary border border-border'
          }`}
        >
          <span
            className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${
              notifEnabled ? 'left-7' : 'left-1'
            }`}
          />
        </button>
      </div>

      {/* Filtros */}
      <div className="px-5 mb-3">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${
                filter === tab.key
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card text-muted-foreground border-border'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de notificações */}
      <div className="px-5 pb-6">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center">
              <Bell size={28} className="text-muted-foreground" />
            </div>
            <p className="text-foreground font-bold text-base">Nenhuma notificação</p>
            <p className="text-muted-foreground text-sm text-center">
              Quando tiver novidades por aqui, elas aparecerão nesta lista.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((notif) => {
              const cfg = typeConfig[notif.type];
              const Icon = cfg.icon;
              return (
                <div
                  key={notif.id}
                  onClick={() => markRead(notif.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && markRead(notif.id)}
                  className={`w-full text-left bg-card border rounded-2xl px-4 py-3.5 flex items-start gap-3 transition-all relative cursor-pointer ${
                    notif.read ? 'border-border opacity-70' : 'border-primary/20'
                  }`}
                >
                  {/* Dot não lida */}
                  {!notif.read && (
                    <span
                      className="absolute top-3.5 right-4 w-2 h-2 rounded-full bg-primary"
                      style={{ boxShadow: '0 0 6px oklch(0.62 0.22 252 / 0.7)' }}
                    />
                  )}

                  {/* Ícone */}
                  <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${cfg.bg}`}>
                    <Icon size={18} className={cfg.color} />
                  </div>

                  {/* Texto */}
                  <div className="flex-1 min-w-0 pr-8">
                    <p className={`text-sm font-bold leading-snug ${notif.read ? 'text-muted-foreground' : 'text-foreground'}`}>
                      {notif.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed line-clamp-2">
                      {notif.description}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 font-semibold opacity-60">
                      {notif.time}
                    </p>
                  </div>

                  {/* Botão deletar */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteNotif(notif.id);
                    }}
                    className="absolute bottom-3 right-3 w-7 h-7 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors"
                    style={{ opacity: 0.4 }}
                    aria-label="Deletar notificação"
                  >
                    <Trash2 size={13} className="text-muted-foreground" />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Botão limpar tudo */}
        {filtered.length > 0 && (
          <button
            onClick={clearAll}
            className="w-full mt-4 h-11 rounded-2xl bg-secondary border border-border text-muted-foreground font-bold text-sm flex items-center justify-center gap-2"
          >
            <Trash2 size={15} />
            Limpar todas as notificações
          </button>
        )}
      </div>
    </MobileLayout>
  );
}
