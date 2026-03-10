import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Bell,
  MessageSquare,
  LogOut,
  Zap,
  Wallet,
  Send,
  X,
  ChevronRight,
  Crown,
  Search,
  Plus,
  Minus,
  Check,
  RefreshCw,
} from 'lucide-react';
import { supabaseAdmin } from '@/lib/supabase';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';

// ---- TYPES ----
interface AppUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  level: string;
  xp: number;
  points: number;
  streak: number;
  goal: string;
  plan: string;
  is_active: boolean;
  created_at: string;
}

interface SupportTicket {
  id: string;
  user_name: string;
  user_email: string;
  subject: string;
  message: string;
  status: 'open' | 'replied' | 'closed';
  admin_reply: string | null;
  created_at: string;
}

type Tab = 'usuarios' | 'notificacoes' | 'suporte';

// ---- PLAN BADGE COLORS ----
const planColor: Record<string, string> = {
  'Elite': 'text-chart-2 bg-chart-2/10 border-chart-2/20',
  'Pro': 'text-primary bg-primary/10 border-primary/20',
  'Básico': 'text-muted-foreground bg-secondary border-border',
};

const levelColor: Record<string, string> = {
  'Elite': '#00e676',
  'Ouro': '#ffd700',
  'Prata': '#c0c0c0',
  'Bronze': '#cd7f32',
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('usuarios');
  const [users, setUsers] = useState<AppUser[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Modal usuário
  const [selectedUser, setSelectedUser] = useState<AppUser | null>(null);
  const [editXp, setEditXp] = useState(0);
  const [editPoints, setEditPoints] = useState(0);
  const [saving, setSaving] = useState(false);

  // Modal notificação
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifTitle, setNotifTitle] = useState('');
  const [notifMessage, setNotifMessage] = useState('');
  const [notifType, setNotifType] = useState<'geral' | 'treino' | 'coach' | 'xp' | 'pontos'>('geral');
  const [notifTarget, setNotifTarget] = useState<'all' | 'pro' | 'elite' | 'basic'>('all');
  const [sendingNotif, setSendingNotif] = useState(false);

  // Modal suporte
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [replyText, setReplyText] = useState('');
  const [sendingReply, setSendingReply] = useState(false);

  // Auth guard
  useEffect(() => {
    if (!sessionStorage.getItem('nexora_admin')) {
      navigate('/admin');
    }
  }, [navigate]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [{ data: usersData }, { data: ticketsData }] = await Promise.all([
        supabaseAdmin.from('app_users').select('*').order('created_at', { ascending: false }),
        supabaseAdmin.from('support_tickets').select('*').order('created_at', { ascending: false }),
      ]);
      if (usersData) setUsers(usersData);
      if (ticketsData) setTickets(ticketsData);
    } catch {
      toast.error('Erro ao carregar dados');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleLogout = () => {
    sessionStorage.removeItem('nexora_admin');
    navigate('/admin');
  };

  // ---- USUÁRIOS ----
  const openUser = (user: AppUser) => {
    setSelectedUser(user);
    setEditXp(user.xp);
    setEditPoints(user.points);
  };

  const saveUserStats = async () => {
    if (!selectedUser) return;
    setSaving(true);
    try {
      const { error } = await supabaseAdmin
        .from('app_users')
        .update({ xp: editXp, points: editPoints, updated_at: new Date().toISOString() })
        .eq('id', selectedUser.id);
      if (error) throw error;
      toast.success(`Dados de ${selectedUser.name} atualizados!`);
      setUsers((prev) => prev.map((u) => u.id === selectedUser.id ? { ...u, xp: editXp, points: editPoints } : u));
      setSelectedUser(null);
    } catch {
      toast.error('Erro ao salvar alterações');
    } finally {
      setSaving(false);
    }
  };

  // ---- NOTIFICAÇÕES ----
  const sendNotification = async () => {
    if (!notifTitle.trim() || !notifMessage.trim()) {
      toast.error('Preencha título e mensagem');
      return;
    }
    setSendingNotif(true);
    try {
      // Salva a notificação admin
      const { data: notif, error: notifErr } = await supabaseAdmin
        .from('admin_notifications')
        .insert({ title: notifTitle, message: notifMessage, type: notifType, target: notifTarget })
        .select()
        .single();
      if (notifErr) throw notifErr;

      // Determina usuários alvo
      let targetUsers = users;
      if (notifTarget === 'pro') targetUsers = users.filter((u) => u.plan === 'Pro');
      if (notifTarget === 'elite') targetUsers = users.filter((u) => u.plan === 'Elite');
      if (notifTarget === 'basic') targetUsers = users.filter((u) => u.plan === 'Básico');

      // Insere notificações para cada usuário alvo
      if (targetUsers.length > 0) {
        const notifRows = targetUsers.map((u) => ({
          user_id: u.id,
          admin_notif_id: notif.id,
          title: notifTitle,
          message: notifMessage,
          type: notifType,
        }));
        const { error: rowsErr } = await supabaseAdmin.from('user_notifications').insert(notifRows);
        if (rowsErr) throw rowsErr;
      }

      toast.success(`Notificação enviada para ${targetUsers.length} usuário(s)!`);
      setNotifOpen(false);
      setNotifTitle('');
      setNotifMessage('');
    } catch {
      toast.error('Erro ao enviar notificação');
    } finally {
      setSendingNotif(false);
    }
  };

  // ---- SUPORTE ----
  const openTicket = (ticket: SupportTicket) => {
    setSelectedTicket(ticket);
    setReplyText(ticket.admin_reply || '');
  };

  const sendReply = async () => {
    if (!selectedTicket || !replyText.trim()) {
      toast.error('Digite uma resposta');
      return;
    }
    setSendingReply(true);
    try {
      const { error } = await supabaseAdmin
        .from('support_tickets')
        .update({ admin_reply: replyText, status: 'replied', replied_at: new Date().toISOString() })
        .eq('id', selectedTicket.id);
      if (error) throw error;
      toast.success('Resposta enviada!');
      setTickets((prev) => prev.map((t) => t.id === selectedTicket.id
        ? { ...t, admin_reply: replyText, status: 'replied' } : t));
      setSelectedTicket(null);
    } catch {
      toast.error('Erro ao enviar resposta');
    } finally {
      setSendingReply(false);
    }
  };

  const closeTicket = async (id: string) => {
    try {
      await supabaseAdmin.from('support_tickets').update({ status: 'closed' }).eq('id', id);
      setTickets((prev) => prev.map((t) => t.id === id ? { ...t, status: 'closed' } : t));
      toast.success('Ticket fechado');
    } catch {
      toast.error('Erro ao fechar ticket');
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const openTickets = tickets.filter((t) => t.status === 'open').length;
  const totalUsers = users.length;
  const proUsers = users.filter((u) => u.plan === 'Pro' || u.plan === 'Elite').length;

  const tabs: { key: Tab; label: string; icon: typeof Users; badge?: number }[] = [
    { key: 'usuarios', label: 'Usuários', icon: Users, badge: totalUsers },
    { key: 'notificacoes', label: 'Notificações', icon: Bell },
    { key: 'suporte', label: 'Suporte', icon: MessageSquare, badge: openTickets },
  ];

  return (
    <div className="min-h-screen bg-background" style={{ maxWidth: '480px', margin: '0 auto' }}>
      {/* Header */}
      <div
        className="sticky top-0 z-20 px-5 py-4 flex items-center justify-between"
        style={{ background: 'oklch(0.09 0.010 264)', borderBottom: '1px solid oklch(0.20 0.018 264)' }}
      >
        <div>
          <h1 className="text-lg font-black text-foreground">Painel Admin</h1>
          <p className="text-xs text-muted-foreground">Nexora Control Center</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={loadData}
            className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center"
          >
            <RefreshCw size={16} className="text-muted-foreground" />
          </button>
          <button
            onClick={handleLogout}
            className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center"
          >
            <LogOut size={16} className="text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="px-5 pt-4 pb-2 grid grid-cols-3 gap-2">
        {[
          { label: 'Usuários', value: totalUsers, icon: Users, color: 'text-primary' },
          { label: 'Assinantes', value: proUsers, icon: Crown, color: 'text-chart-3' },
          { label: 'Suporte', value: openTickets, icon: MessageSquare, color: 'text-chart-5' },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-card border border-border rounded-2xl p-3 flex flex-col items-center gap-1">
              <Icon size={18} className={s.color} />
              <p className="text-xl font-black text-foreground">{s.value}</p>
              <p className="text-[10px] text-muted-foreground font-semibold">{s.label}</p>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="px-5 pt-3 pb-2 flex gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold border transition-all relative ${
                tab === t.key
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card text-muted-foreground border-border'
              }`}
            >
              <Icon size={14} />
              {t.label}
              {t.badge !== undefined && t.badge > 0 && (
                <span className={`absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full text-[9px] font-black flex items-center justify-center ${
                  tab === t.key ? 'bg-white text-primary' : 'bg-primary text-white'
                }`}>
                  {t.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ===================== TAB: USUÁRIOS ===================== */}
      {tab === 'usuarios' && (
        <div className="px-5 pb-24">
          {/* Search */}
          <div className="relative mb-3">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar por nome ou email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-10 rounded-xl text-sm"
              style={{ background: 'oklch(0.13 0.013 264)', border: '1px solid oklch(0.20 0.018 264)' }}
            />
          </div>

          {loading ? (
            <div className="space-y-2">
              {[1,2,3].map((i) => (
                <div key={i} className="h-20 bg-card border border-border rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {filteredUsers.map((user) => (
                <button
                  key={user.id}
                  onClick={() => openUser(user)}
                  className="w-full bg-card border border-border rounded-2xl px-4 py-3 flex items-center gap-3 text-left"
                >
                  {/* Avatar */}
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-black text-foreground"
                    style={{
                      background: 'oklch(0.16 0.015 264)',
                      border: `2px solid ${levelColor[user.level] || '#c0c0c0'}`,
                    }}
                  >
                    {user.avatar || user.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-foreground truncate">{user.name}</p>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${planColor[user.plan] || planColor['Básico']}`}>
                        {user.plan}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[10px] font-bold" style={{ color: levelColor[user.level] }}>{user.level}</span>
                      <span className="text-[10px] text-muted-foreground">⚡ {user.xp} XP</span>
                      <span className="text-[10px] text-muted-foreground">⭐ {user.points} pts</span>
                    </div>
                  </div>
                  <ChevronRight size={14} className="text-muted-foreground flex-shrink-0" />
                </button>
              ))}
              {filteredUsers.length === 0 && (
                <p className="text-center text-muted-foreground text-sm py-8">Nenhum usuário encontrado</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* ===================== TAB: NOTIFICAÇÕES ===================== */}
      {tab === 'notificacoes' && (
        <div className="px-5 pb-24">
          <button
            onClick={() => setNotifOpen(true)}
            className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-bold text-sm flex items-center justify-center gap-2 mb-4"
          >
            <Bell size={16} />
            Enviar Nova Notificação
          </button>

          <div className="bg-card border border-border rounded-2xl p-4">
            <h3 className="text-sm font-black text-foreground mb-3">Sobre Notificações</h3>
            <div className="space-y-2">
              {[
                { icon: Users, text: 'Envie para todos os usuários do app' },
                { icon: Crown, text: 'Filtre por plano: Básico, Pro ou Elite' },
                { icon: Bell, text: 'Tipos: Geral, Treino, Coach, XP, Pontos' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon size={14} className="text-primary" />
                    </div>
                    <p className="text-xs text-muted-foreground">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ===================== TAB: SUPORTE ===================== */}
      {tab === 'suporte' && (
        <div className="px-5 pb-24">
          {loading ? (
            <div className="space-y-2">
              {[1,2,3].map((i) => <div key={i} className="h-24 bg-card border border-border rounded-2xl animate-pulse" />)}
            </div>
          ) : tickets.length === 0 ? (
            <div className="flex flex-col items-center py-12 gap-3">
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center">
                <MessageSquare size={24} className="text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-sm">Nenhum ticket de suporte</p>
            </div>
          ) : (
            <div className="space-y-2">
              {tickets.map((ticket) => (
                <button
                  key={ticket.id}
                  onClick={() => openTicket(ticket)}
                  className="w-full bg-card border border-border rounded-2xl px-4 py-3.5 text-left"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-bold text-foreground truncate">{ticket.user_name}</p>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          ticket.status === 'open' ? 'bg-chart-5/10 text-chart-5 border border-chart-5/20' :
                          ticket.status === 'replied' ? 'bg-primary/10 text-primary border border-primary/20' :
                          'bg-secondary text-muted-foreground border border-border'
                        }`}>
                          {ticket.status === 'open' ? 'Aberto' : ticket.status === 'replied' ? 'Respondido' : 'Fechado'}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-foreground mb-0.5">{ticket.subject}</p>
                      <p className="text-xs text-muted-foreground line-clamp-2">{ticket.message}</p>
                    </div>
                    <ChevronRight size={14} className="text-muted-foreground flex-shrink-0 mt-1" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ===================== MODAL: EDITAR USUÁRIO ===================== */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div className="absolute inset-0 bg-background/80" onClick={() => setSelectedUser(null)} />
          <div className="relative w-full max-w-md bg-card border border-border rounded-t-3xl" style={{ maxHeight: '90vh', overflow: 'auto' }}>
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-border" />
            </div>
            <div className="flex items-center justify-between px-5 py-3 border-b border-border">
              <h2 className="text-base font-black text-foreground">Editar Usuário</h2>
              <button onClick={() => setSelectedUser(null)} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                <X size={15} className="text-muted-foreground" />
              </button>
            </div>

            <div className="px-5 py-4 space-y-4">
              {/* Info do usuário */}
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-black text-foreground"
                  style={{ background: 'oklch(0.16 0.015 264)', border: `2px solid ${levelColor[selectedUser.level] || '#c0c0c0'}` }}
                >
                  {selectedUser.avatar || selectedUser.name.slice(0, 2)}
                </div>
                <div>
                  <p className="font-black text-foreground">{selectedUser.name}</p>
                  <p className="text-xs text-muted-foreground">{selectedUser.email}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs font-bold" style={{ color: levelColor[selectedUser.level] }}>{selectedUser.level}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${planColor[selectedUser.plan] || planColor['Básico']}`}>{selectedUser.plan}</span>
                  </div>
                </div>
              </div>

              {/* Linha de detalhes */}
              <div className="bg-secondary rounded-2xl p-3 grid grid-cols-3 gap-2 text-center">
                {[
                  { label: 'Streak', value: `${selectedUser.streak}🔥` },
                  { label: 'Objetivo', value: selectedUser.goal },
                  { label: 'Plano', value: selectedUser.plan },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="text-[10px] text-muted-foreground font-semibold">{item.label}</p>
                    <p className="text-xs font-bold text-foreground truncate">{item.value}</p>
                  </div>
                ))}
              </div>

              {/* Editar XP */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground flex items-center gap-1.5">
                  <Zap size={14} className="text-chart-2" /> XP
                </label>
                <div className="flex items-center gap-3">
                  <button onClick={() => setEditXp((v) => Math.max(0, v - 50))} className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground font-bold text-lg">
                    <Minus size={16} />
                  </button>
                  <div className="flex-1 bg-secondary rounded-xl px-4 py-2 text-center">
                    <span className="text-foreground font-black text-xl">{editXp}</span>
                    <span className="text-muted-foreground text-xs ml-1">XP</span>
                  </div>
                  <button onClick={() => setEditXp((v) => v + 50)} className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground font-bold text-lg">
                    <Plus size={16} />
                  </button>
                </div>
                <div className="flex gap-2">
                  {[100, 500, 1000].map((n) => (
                    <button key={n} onClick={() => setEditXp((v) => v + n)} className="flex-1 py-1.5 rounded-xl bg-secondary text-xs font-bold text-muted-foreground border border-border">
                      +{n}
                    </button>
                  ))}
                </div>
              </div>

              {/* Editar Pontos */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground flex items-center gap-1.5">
                  <Wallet size={14} className="text-chart-4" /> Pontos
                </label>
                <div className="flex items-center gap-3">
                  <button onClick={() => setEditPoints((v) => Math.max(0, v - 10))} className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground font-bold text-lg">
                    <Minus size={16} />
                  </button>
                  <div className="flex-1 bg-secondary rounded-xl px-4 py-2 text-center">
                    <span className="text-foreground font-black text-xl">{editPoints}</span>
                    <span className="text-muted-foreground text-xs ml-1">pts</span>
                  </div>
                  <button onClick={() => setEditPoints((v) => v + 10)} className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground font-bold text-lg">
                    <Plus size={16} />
                  </button>
                </div>
                <div className="flex gap-2">
                  {[50, 100, 500].map((n) => (
                    <button key={n} onClick={() => setEditPoints((v) => v + n)} className="flex-1 py-1.5 rounded-xl bg-secondary text-xs font-bold text-muted-foreground border border-border">
                      +{n}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={saveUserStats}
                disabled={saving}
                className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-bold text-sm flex items-center justify-center gap-2"
              >
                {saving ? 'Salvando...' : <><Check size={16} /> Salvar Alterações</>}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== MODAL: ENVIAR NOTIFICAÇÃO ===================== */}
      {notifOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div className="absolute inset-0 bg-background/80" onClick={() => setNotifOpen(false)} />
          <div className="relative w-full max-w-md bg-card border border-border rounded-t-3xl" style={{ maxHeight: '90vh', overflow: 'auto' }}>
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-border" />
            </div>
            <div className="flex items-center justify-between px-5 py-3 border-b border-border">
              <h2 className="text-base font-black text-foreground">Enviar Notificação</h2>
              <button onClick={() => setNotifOpen(false)} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                <X size={15} className="text-muted-foreground" />
              </button>
            </div>
            <div className="px-5 py-4 space-y-4">
              {/* Título */}
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground">Título</label>
                <Input
                  placeholder="Ex: Novo treino disponível!"
                  value={notifTitle}
                  onChange={(e) => setNotifTitle(e.target.value)}
                  className="h-11 rounded-xl text-sm"
                  style={{ background: 'oklch(0.13 0.013 264)', border: '1px solid oklch(0.20 0.018 264)' }}
                />
              </div>

              {/* Mensagem */}
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground">Mensagem</label>
                <textarea
                  placeholder="Digite a mensagem da notificação..."
                  value={notifMessage}
                  onChange={(e) => setNotifMessage(e.target.value)}
                  rows={3}
                  className="w-full rounded-xl px-3 py-2.5 text-sm resize-none text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary"
                  style={{ background: 'oklch(0.13 0.013 264)', border: '1px solid oklch(0.20 0.018 264)' }}
                />
              </div>

              {/* Tipo */}
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground">Tipo</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['geral', 'treino', 'coach', 'xp', 'pontos'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setNotifType(t)}
                      className={`py-2 rounded-xl text-xs font-bold border capitalize ${
                        notifType === t ? 'bg-primary text-primary-foreground border-primary' : 'bg-secondary text-muted-foreground border-border'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Destino */}
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground">Enviar para</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { key: 'all', label: `Todos (${users.length})` },
                    { key: 'pro', label: `Pro (${users.filter(u => u.plan === 'Pro').length})` },
                    { key: 'elite', label: `Elite (${users.filter(u => u.plan === 'Elite').length})` },
                    { key: 'basic', label: `Básico (${users.filter(u => u.plan === 'Básico').length})` },
                  ].map((t) => (
                    <button
                      key={t.key}
                      onClick={() => setNotifTarget(t.key as typeof notifTarget)}
                      className={`py-2.5 rounded-xl text-xs font-bold border ${
                        notifTarget === t.key ? 'bg-primary text-primary-foreground border-primary' : 'bg-secondary text-muted-foreground border-border'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={sendNotification}
                disabled={sendingNotif}
                className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-bold text-sm flex items-center justify-center gap-2"
              >
                {sendingNotif ? 'Enviando...' : <><Send size={15} /> Enviar Notificação</>}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== MODAL: RESPONDER TICKET ===================== */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div className="absolute inset-0 bg-background/80" onClick={() => setSelectedTicket(null)} />
          <div className="relative w-full max-w-md bg-card border border-border rounded-t-3xl" style={{ maxHeight: '90vh', overflow: 'auto' }}>
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-border" />
            </div>
            <div className="flex items-center justify-between px-5 py-3 border-b border-border">
              <h2 className="text-base font-black text-foreground">Ticket de Suporte</h2>
              <button onClick={() => setSelectedTicket(null)} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                <X size={15} className="text-muted-foreground" />
              </button>
            </div>
            <div className="px-5 py-4 space-y-4">
              {/* Dados do ticket */}
              <div className="bg-secondary rounded-2xl p-3">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-black text-foreground">{selectedTicket.user_name}</p>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    selectedTicket.status === 'open' ? 'bg-chart-5/10 text-chart-5 border border-chart-5/20' :
                    selectedTicket.status === 'replied' ? 'bg-primary/10 text-primary border border-primary/20' :
                    'bg-secondary text-muted-foreground border border-border'
                  }`}>
                    {selectedTicket.status === 'open' ? 'Aberto' : selectedTicket.status === 'replied' ? 'Respondido' : 'Fechado'}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{selectedTicket.user_email}</p>
                <p className="text-xs font-bold text-foreground mt-2">{selectedTicket.subject}</p>
              </div>

              {/* Mensagem do usuário */}
              <div>
                <p className="text-xs font-bold text-muted-foreground mb-1.5">Mensagem do usuário:</p>
                <div className="bg-card border border-border rounded-xl p-3">
                  <p className="text-sm text-foreground leading-relaxed">{selectedTicket.message}</p>
                </div>
              </div>

              {/* Resposta anterior */}
              {selectedTicket.admin_reply && (
                <div>
                  <p className="text-xs font-bold text-primary mb-1.5">Sua resposta anterior:</p>
                  <div className="bg-primary/5 border border-primary/20 rounded-xl p-3">
                    <p className="text-sm text-foreground leading-relaxed">{selectedTicket.admin_reply}</p>
                  </div>
                </div>
              )}

              {/* Campo de resposta */}
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground">Sua resposta</label>
                <textarea
                  placeholder="Digite sua resposta para o usuário..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  rows={4}
                  className="w-full rounded-xl px-3 py-2.5 text-sm resize-none text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary"
                  style={{ background: 'oklch(0.13 0.013 264)', border: '1px solid oklch(0.20 0.018 264)' }}
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={sendReply}
                  disabled={sendingReply}
                  className="flex-1 h-12 rounded-2xl bg-primary text-primary-foreground font-bold text-sm flex items-center justify-center gap-2"
                >
                  {sendingReply ? 'Enviando...' : <><Send size={14} /> Responder</>}
                </button>
                {selectedTicket.status !== 'closed' && (
                  <button
                    onClick={() => { closeTicket(selectedTicket.id); setSelectedTicket(null); }}
                    className="h-12 px-4 rounded-2xl bg-secondary border border-border text-muted-foreground font-bold text-xs"
                  >
                    Fechar
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
