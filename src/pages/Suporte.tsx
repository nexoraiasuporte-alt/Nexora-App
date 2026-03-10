import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HelpCircle, Mail, MessageSquare, Send, Check } from 'lucide-react';
import { MobileLayout, PageHeader } from '@/components/nexora/MobileLayout';
import { Input } from '@/components/ui/input';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import { mockUser } from '@/lib/nexora-data';

const SUBJECTS = [
  'Problema com pontos ou XP',
  'Bug no aplicativo',
  'Dúvida sobre planos',
  'Problema com treinos',
  'Solicitação de cancelamento',
  'Outro assunto',
];

export default function Suporte() {
  const navigate = useNavigate();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = async () => {
    if (!subject) {
      toast.error('Selecione um assunto');
      return;
    }
    if (!message.trim() || message.trim().length < 10) {
      toast.error('Descreva melhor o seu problema (mínimo 10 caracteres)');
      return;
    }

    setSending(true);
    try {
      const { error } = await supabase.from('support_tickets').insert({
        user_name: mockUser.name,
        user_email: 'rafael.silva@gmail.com',
        subject,
        message: message.trim(),
      });
      if (error) throw error;
      setSent(true);
      toast.success('Mensagem enviada! Responderemos em breve.');
    } catch {
      toast.error('Erro ao enviar mensagem. Tente novamente.');
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <MobileLayout>
        <PageHeader title="Suporte" onBack={() => navigate(-1)} />
        <div className="flex flex-col items-center justify-center px-5 py-20 gap-5">
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center"
            style={{ background: 'oklch(0.62 0.22 252 / 0.1)', border: '1px solid oklch(0.62 0.22 252 / 0.3)' }}
          >
            <Check size={36} className="text-primary" />
          </div>
          <div className="text-center">
            <h2 className="text-xl font-black text-foreground">Mensagem Enviada!</h2>
            <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
              Recebemos sua mensagem e nossa equipe responderá em breve pelo aplicativo.
            </p>
            <p className="text-xs text-muted-foreground mt-3">
              Tempo médio de resposta: até 24 horas
            </p>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-bold text-sm mt-2"
          >
            Voltar ao Perfil
          </button>
          <button
            onClick={() => { setSent(false); setSubject(''); setMessage(''); }}
            className="text-sm text-muted-foreground font-semibold"
          >
            Enviar outra mensagem
          </button>
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout>
      <PageHeader title="Suporte" subtitle="Fale com nossa equipe" onBack={() => navigate(-1)} />

      <div className="px-5 pb-8">
        {/* Info card */}
        <div className="mt-4 mb-5 bg-card border border-border rounded-2xl p-4 flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
            <HelpCircle size={20} className="text-primary" />
          </div>
          <div>
            <p className="text-sm font-black text-foreground">Como podemos ajudar?</p>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              Descreva seu problema ou dúvida. Nossa equipe responderá diretamente aqui no app em até 24h.
            </p>
          </div>
        </div>

        {/* Canais de contato */}
        <div className="mb-5">
          <div className="flex gap-3">
            <div className="flex-1 bg-card border border-border rounded-2xl p-3 flex items-center gap-2">
              <Mail size={16} className="text-primary flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] text-muted-foreground font-semibold">Email</p>
                <p className="text-xs font-bold text-foreground truncate">nexora.iasuporte@gmail.com</p>
              </div>
            </div>
            <div className="flex-1 bg-card border border-border rounded-2xl p-3 flex items-center gap-2">
              <MessageSquare size={16} className="text-chart-2 flex-shrink-0" />
              <div>
                <p className="text-[10px] text-muted-foreground font-semibold">Resposta</p>
                <p className="text-xs font-bold text-foreground">Até 24h</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-4">
          {/* Assunto */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-foreground">Assunto</label>
            <div className="grid grid-cols-1 gap-2">
              {SUBJECTS.map((s) => (
                <button
                  key={s}
                  onClick={() => setSubject(s)}
                  className={`px-4 py-3 rounded-xl text-sm font-semibold text-left border transition-all ${
                    subject === s
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card text-muted-foreground border-border'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Mensagem */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-foreground">
              Descreva seu problema
            </label>
            <textarea
              placeholder="Escreva aqui com o máximo de detalhes possível..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className="w-full rounded-2xl px-4 py-3 text-sm resize-none text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary"
              style={{
                background: 'oklch(0.13 0.013 264)',
                border: '1px solid oklch(0.20 0.018 264)',
              }}
            />
            <p className="text-xs text-muted-foreground text-right">{message.length} caracteres</p>
          </div>

          {/* Identificação */}
          <div className="bg-secondary rounded-2xl p-3">
            <p className="text-xs text-muted-foreground font-semibold mb-1">Enviando como:</p>
            <p className="text-sm font-bold text-foreground">{mockUser.name}</p>
            <p className="text-xs text-muted-foreground">rafael.silva@gmail.com</p>
          </div>

          <button
            onClick={handleSend}
            disabled={sending}
            className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-bold text-base flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            {sending ? (
              'Enviando...'
            ) : (
              <>
                <Send size={18} />
                Enviar Mensagem
              </>
            )}
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}
