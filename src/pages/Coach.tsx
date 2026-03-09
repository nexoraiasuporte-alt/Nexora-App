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
  { icon: Dumbbell, label: 'Treino de hoje', text: 'Qual treino devo fazer hoje?' },
  { icon: Apple, label: 'Dica de dieta', text: 'Me dá uma dica de alimentação para ganhar músculo' },
  { icon: Flame, label: 'Motivação', text: 'Preciso de motivação para treinar' },
  { icon: Zap, label: 'Ganhar XP', text: 'Como ganho mais XP rápido?' },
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

  // Simple bold markdown renderer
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
        {/* Header */}
        <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-border flex-shrink-0">
          <div className="relative">
            <img
              src={LOGO_URL}
              alt="Coach"
              className="w-11 h-11 rounded-2xl object-cover"
            />
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-primary rounded-full border-2 border-background" />
          </div>
          <div className="flex-1">
            <h1 className="text-base font-black text-foreground">Coach IA</h1>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-muted-foreground text-xs font-medium">Personal trainer virtual • Online</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-primary bg-opacity-15 px-2.5 py-1.5 rounded-full">
            <Bot size={13} className="text-primary" />
            <span className="text-primary text-xs font-bold">Pro</span>
          </div>
        </div>

        {/* Quick suggestions — only show when few messages */}
        {messages.length <= 1 && (
          <div className="px-4 pt-3 flex-shrink-0">
            <p className="text-muted-foreground text-xs font-semibold mb-2 uppercase tracking-wider">Sugestões rápidas</p>
            <div className="grid grid-cols-2 gap-2">
              {quickSuggestions.map((s) => {
                const Icon = s.icon;
                return (
                  <button
                    key={s.label}
                    onClick={() => send(s.text)}
                    className="flex items-center gap-2 bg-card border border-border rounded-2xl px-3 py-3 text-left"
                  >
                    <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon size={16} className="text-primary" />
                    </div>
                    <span className="text-foreground text-xs font-bold leading-tight">{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div className="flex-shrink-0 mt-1">
                {msg.role === 'ai' ? (
                  <img src={LOGO_URL} alt="Coach" className="w-8 h-8 rounded-xl object-cover" />
                ) : (
                  <div className="w-8 h-8 rounded-xl bg-secondary flex items-center justify-center">
                    <User size={15} className="text-muted-foreground" />
                  </div>
                )}
              </div>

              {/* Bubble */}
              <div
                className={`max-w-xs rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-primary text-primary-foreground rounded-tr-sm'
                    : 'bg-card border border-border text-foreground rounded-tl-sm'
                }`}
              >
                {msg.role === 'ai' ? renderText(msg.text) : msg.text}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex gap-2.5">
              <img src={LOGO_URL} alt="Coach" className="w-8 h-8 rounded-xl object-cover mt-1 flex-shrink-0" />
              <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3">
                <div className="flex gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Scroll to bottom button */}
          {messages.length > 4 && (
            <button
              onClick={() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="mx-auto flex items-center gap-1 text-muted-foreground text-xs"
            >
              <ChevronDown size={14} /> Ver mais
            </button>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="px-4 pb-4 pt-3 border-t border-border flex-shrink-0">
          <div className="flex gap-2 items-center">
            <button className="w-11 h-11 bg-secondary rounded-2xl flex items-center justify-center flex-shrink-0">
              <Mic size={18} className="text-muted-foreground" />
            </button>
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send(input)}
              placeholder="Pergunte ao seu Coach..."
              className="flex-1 h-11 bg-secondary border-border rounded-2xl text-foreground placeholder:text-muted-foreground text-sm"
            />
            <button
              onClick={() => send(input)}
              disabled={!input.trim()}
              className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all ${
                input.trim() ? 'bg-primary' : 'bg-secondary'
              }`}
            >
              <Send size={18} className={input.trim() ? 'text-primary-foreground' : 'text-muted-foreground'} />
            </button>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}
