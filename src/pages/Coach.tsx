import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Dumbbell, Apple, Flame, Zap, Mic, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { mockUser } from '@/lib/nexora-data';

const LOGO_URL = 'https://pub-c0bfb119504542e0b2e6ebc8f6b3b1df.r2.dev/user-uploads/user_35OdVWeyeILxxAPeIaNYaH9emCj/c1da2be1-e95c-44d0-b037-09a5d1b849dd.png';

interface Message {
  id: number;
  role: 'user' | 'ai';
  text: string;
}

const quickSuggestions = [
  { icon: Dumbbell, label: 'Treino de hoje', text: 'Qual treino devo fazer hoje?', color: 'oklch(0.62 0.22 252)', bg: 'oklch(0.62 0.22 252 / 0.15)' },
  { icon: Apple, label: 'Dica de dieta', text: 'Me dá uma dica de alimentação para ganhar músculo', color: 'oklch(0.55 0.22 298)', bg: 'oklch(0.55 0.22 298 / 0.15)' },
  { icon: Flame, label: 'Motivação', text: 'Preciso de motivação para treinar', color: 'oklch(0.60 0.22 20)', bg: 'oklch(0.60 0.22 20 / 0.15)' },
  { icon: Zap, label: 'Ganhar XP', text: 'Como ganho mais XP rápido?', color: 'oklch(0.72 0.20 60)', bg: 'oklch(0.72 0.20 60 / 0.15)' },
];

const aiResponses: Record<string, string> = {
  treino: `Com base no seu perfil (${mockUser.weight}kg, objetivo: ${mockUser.goal}), hoje é ideal para treino de **Peito + Tríceps**.\n\n💪 **Supino Reto** — 4x8-12\n💪 **Supino Inclinado** — 3x10\n💪 **Crucifixo** — 3x12\n💪 **Tríceps Corda** — 4x15\n💪 **Paralelas** — 3x falha\n\nDuração estimada: 55 min. Você ganha **+35 XP** e **+23 pontos** ao concluir!`,
  dieta: `Para ${mockUser.goal} no seu nível, foque nisso:\n\n🥩 **Proteína**: 2g por kg = ${mockUser.weight * 2}g/dia\n🍚 **Carboidrato**: Arroz, batata, aveia\n🥑 **Gordura boa**: Ovos, azeite, castanhas\n\n📋 **Refeição pós-treino ideal:**\n• Frango grelhado 200g\n• Arroz integral 150g\n• Brócolis à vontade\n\nNão esqueça de registrar no diário nutricional para ganhar **+2 pontos** por refeição! 🌟`,
  motivação: `Ei, ${mockUser.name.split(' ')[0]}! 🔥\n\nVocê tem **${mockUser.streak} dias** de sequência! Isso é incrível!\n\nSabia que só 20% das pessoas mantêm consistência por mais de 2 semanas? Você está nessa elite!\n\nUm treino hoje significa:\n⚡ +35 XP\n⭐ +23 pontos\n🔥 +1 dia de sequência\n\nSe treinar 3x essa semana, completa a missão semanal e ganha **+20 pontos bônus**. Bora!`,
  xp: `Para maximizar XP no Nexora:\n\n**Ações que geram XP:**\n⚡ Check-in validado: +10 XP\n⚡ Treino completo: +15 XP\n⚡ Treino >40 min: +5 XP bônus\n⚡ Movimento detectado: +5 XP\n\n**Bônus de missão:**\n🎯 Treinar 3x na semana: +20 XP\n🎯 Treinar 5x: +40 XP\n🎯 Semana perfeita: +30 XP\n\nTreinar 4x por semana gera ~**160 XP** semanais! Você está a ${2500 - mockUser.xp} XP do nível Ouro. 🏆`,
  default: `Ótima pergunta! 💪\n\nCom sua dedicação atual (${mockUser.streak} dias de sequência) você está no caminho certo para ${mockUser.goal}.\n\nContinue treinando com consistência e aproveitando as missões diárias. Cada treino te aproxima das recompensas da loja!\n\nPosso te ajudar com treino, alimentação, motivação ou dúvidas sobre pontos e níveis. O que mais você quer saber?`,
};

function getResponse(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes('treino') || lower.includes('exercício') || lower.includes('hoje') || lower.includes('fazer')) return aiResponses.treino;
  if (lower.includes('dieta') || lower.includes('aliment') || lower.includes('comer') || lower.includes('proteín') || lower.includes('músculo')) return aiResponses.dieta;
  if (lower.includes('motiv') || lower.includes('cansad') || lower.includes('preguiç') || lower.includes('ânimo')) return aiResponses.motivação;
  if (lower.includes('xp') || lower.includes('ponto') || lower.includes('nível') || lower.includes('rápido')) return aiResponses.xp;
  return aiResponses.default;
}

export default function Coach() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'ai',
      text: `Olá, ${mockUser.name.split(' ')[0]}! 👋 Sou seu **Coach IA** pessoal do Nexora.\n\nEstou aqui para te ajudar com treinos, nutrição, motivação e estratégias para evoluir mais rápido.\n\nVocê tem uma sequência de **${mockUser.streak} dias** — isso é fantástico! Como posso te ajudar hoje?`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now(), role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      const aiMsg: Message = { id: Date.now() + 1, role: 'ai', text: getResponse(text) };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1000 + Math.random() * 600);
  };

  const renderText = (text: string) => {
    return text.split('\n').map((line, i) => {
      const parts = line.split(/\*\*(.+?)\*\*/g);
      return (
        <span key={i}>
          {parts.map((part, j) =>
            j % 2 === 1 ? <strong key={j} className="font-black text-foreground">{part}</strong> : part
          )}
          {i < text.split('\n').length - 1 && <br />}
        </span>
      );
    });
  };

  return (
    <MobileLayout>
      <div className="flex flex-col h-screen" style={{ height: 'calc(100vh - 72px)' }}>

        {/* ── Header ── */}
        <div
          className="flex items-center gap-3 px-5 pt-5 pb-4 flex-shrink-0"
          style={{ borderBottom: '1px solid oklch(0.62 0.22 252 / 0.15)' }}
        >
          {/* Avatar com glow */}
          <div className="relative">
            <div
              className="absolute -inset-1 rounded-2xl"
              style={{ background: 'oklch(0.62 0.22 252 / 0.20)', filter: 'blur(6px)' }}
            />
            <img
              src={LOGO_URL}
              alt="Coach"
              className="relative w-11 h-11 rounded-2xl object-cover"
              style={{ border: '1.5px solid oklch(0.62 0.22 252 / 0.40)' }}
            />
            {/* Online dot */}
            <div
              className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-background"
              style={{ background: 'oklch(0.62 0.22 252)', boxShadow: '0 0 6px oklch(0.62 0.22 252 / 0.8)' }}
            />
          </div>

          <div className="flex-1">
            <h1 className="text-base font-black text-foreground">Coach IA</h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: 'oklch(0.62 0.22 252)', boxShadow: '0 0 4px oklch(0.62 0.22 252 / 0.8)' }}
              />
              <span className="text-xs font-semibold" style={{ color: 'oklch(0.55 0.02 264)' }}>
                Personal trainer virtual • Online
              </span>
            </div>
          </div>

          {/* Badge Pro */}
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{
              background: 'oklch(0.42 0.22 298 / 0.20)',
              border: '1px solid oklch(0.42 0.22 298 / 0.50)',
              boxShadow: '0 0 10px oklch(0.42 0.22 298 / 0.25)',
            }}
          >
            <Bot size={13} style={{ color: 'oklch(0.75 0.20 298)', filter: 'drop-shadow(0 0 3px oklch(0.55 0.22 298 / 0.8))' }} />
            <span className="text-xs font-black" style={{ color: 'oklch(0.80 0.18 298)' }}>Pro</span>
          </div>
        </div>

        {/* ── Quick Suggestions ── */}
        {messages.length <= 1 && (
          <div className="px-4 pt-3 flex-shrink-0">
            <p
              className="text-xs font-bold mb-2.5 uppercase tracking-widest"
              style={{ color: 'oklch(0.45 0.02 264)' }}
            >
              Sugestões rápidas
            </p>
            <div className="grid grid-cols-2 gap-2">
              {quickSuggestions.map((s) => {
                const Icon = s.icon;
                return (
                  <button
                    key={s.label}
                    onClick={() => send(s.text)}
                    className="flex items-center gap-2.5 rounded-2xl px-3 py-3 text-left transition-all active:scale-95"
                    style={{
                      background: 'oklch(0.11 0.012 264)',
                      border: `1px solid ${s.color}35`,
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: s.bg }}
                    >
                      <Icon size={16} style={{ color: s.color, filter: `drop-shadow(0 0 3px ${s.color}90)` }} />
                    </div>
                    <span className="text-foreground text-xs font-bold leading-tight">{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Messages ── */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div className="flex-shrink-0 mt-1">
                {msg.role === 'ai' ? (
                  <img
                    src={LOGO_URL}
                    alt="Coach"
                    className="w-8 h-8 rounded-xl object-cover"
                    style={{ border: '1px solid oklch(0.62 0.22 252 / 0.3)' }}
                  />
                ) : (
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{ background: 'oklch(0.62 0.22 252)', boxShadow: '0 0 8px oklch(0.62 0.22 252 / 0.35)' }}
                  >
                    <User size={15} style={{ color: 'oklch(0.97 0 0)' }} />
                  </div>
                )}
              </div>

              {/* Bubble */}
              <div
                className={`max-w-xs rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user' ? 'rounded-tr-sm' : 'rounded-tl-sm'
                }`}
                style={
                  msg.role === 'user'
                    ? {
                        background: 'oklch(0.62 0.22 252)',
                        color: 'oklch(0.97 0 0)',
                        boxShadow: '0 2px 12px oklch(0.62 0.22 252 / 0.30)',
                      }
                    : {
                        background: 'oklch(0.11 0.012 264)',
                        border: '1px solid oklch(0.62 0.22 252 / 0.15)',
                        color: 'oklch(0.85 0.01 264)',
                      }
                }
              >
                {msg.role === 'ai' ? renderText(msg.text) : msg.text}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex gap-2.5">
              <img
                src={LOGO_URL}
                alt="Coach"
                className="w-8 h-8 rounded-xl object-cover mt-1 flex-shrink-0"
                style={{ border: '1px solid oklch(0.62 0.22 252 / 0.3)' }}
              />
              <div
                className="rounded-2xl rounded-tl-sm px-4 py-3"
                style={{ background: 'oklch(0.11 0.012 264)', border: '1px solid oklch(0.62 0.22 252 / 0.15)' }}
              >
                <div className="flex gap-1.5 items-center">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full animate-bounce"
                      style={{
                        background: 'oklch(0.62 0.22 252)',
                        animationDelay: `${i * 0.15}s`,
                        boxShadow: '0 0 4px oklch(0.62 0.22 252 / 0.6)',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Scroll to bottom */}
          {messages.length > 4 && (
            <button
              onClick={() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="mx-auto flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full"
              style={{ color: 'oklch(0.70 0.18 252)', background: 'oklch(0.62 0.22 252 / 0.10)' }}
            >
              <ChevronDown size={14} /> Ver mais
            </button>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* ── Input bar ── */}
        <div
          className="px-4 pb-4 pt-3 flex-shrink-0"
          style={{ borderTop: '1px solid oklch(0.62 0.22 252 / 0.12)' }}
        >
          <div className="flex gap-2 items-center">
            {/* Mic */}
            <button
              className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'oklch(0.13 0.013 264)', border: '1px solid oklch(0.20 0.018 264)' }}
            >
              <Mic size={18} className="text-muted-foreground" />
            </button>

            {/* Text input */}
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send(input)}
              placeholder="Pergunte ao seu Coach..."
              className="flex-1 h-11 rounded-2xl text-sm text-foreground placeholder:text-muted-foreground"
              style={{
                background: 'oklch(0.13 0.013 264)',
                border: '1px solid oklch(0.62 0.22 252 / 0.20)',
              }}
            />

            {/* Send */}
            <button
              onClick={() => send(input)}
              disabled={!input.trim()}
              className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all active:scale-95"
              style={
                input.trim()
                  ? {
                      background: 'oklch(0.62 0.22 252)',
                      boxShadow: '0 0 14px oklch(0.62 0.22 252 / 0.40)',
                    }
                  : { background: 'oklch(0.13 0.013 264)', border: '1px solid oklch(0.20 0.018 264)' }
              }
            >
              <Send
                size={18}
                style={{ color: input.trim() ? 'oklch(0.97 0 0)' : 'oklch(0.45 0.02 264)' }}
              />
            </button>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}
