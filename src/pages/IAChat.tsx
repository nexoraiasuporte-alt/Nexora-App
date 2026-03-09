import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Send, Bot, User, Dumbbell, Apple, TrendingUp, Zap } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { MobileLayout } from '@/components/nexora/MobileLayout';

interface Message {
  id: number;
  role: 'user' | 'ai';
  text: string;
  time: string;
}

const suggestions = [
  'Qual treino faço hoje?',
  'Como bater minha meta de proteína?',
  'Estou sem motivação...',
  'Quantos pontos preciso para o Elite?',
];

const aiResponses: Record<string, string> = {
  treino: 'Hoje é dia de Peito + Tríceps! Você já completou 2 exercícios. Faltam apenas 4. Você consegue! Cada série te aproxima mais dos seus pontos e do próximo nível. Vai lá! 💪',
  proteína: 'Você está em 90g de proteína hoje. Meta: 160g. Dica: adicione uma porção de whey pós-treino (+25g) e um frango no jantar (+45g). Você vai bater! 🥩',
  motivação: 'Ei, entendo você! Mas sabia que você tem uma sequência de 12 dias ativos? Não deixe quebrar agora! Um treino curto de 20 minutos já conta. Você vai se sentir muito melhor depois. Confia! 🔥',
  pontos: 'Você tem 480 pontos. Para resgatar o Whey Protein precisa de 5000 pts. Com 3 treinos por semana você ganha ~276 pts/mês. Em uns 16 meses você chega lá! Mas o nível Elite abre mais missões e você pode chegar mais rápido 🚀',
  default: 'Boa pergunta! Continue firme nos seus treinos e você vai chegar lá. Lembre: consistência é a chave do sucesso. Cada treino conta! 💪',
};

function getAIResponse(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes('treino') || lower.includes('exercício') || lower.includes('hoje')) {
    return aiResponses.treino;
  }
  if (lower.includes('proteína') || lower.includes('comida') || lower.includes('meta')) {
    return aiResponses.proteína;
  }
  if (lower.includes('motivação') || lower.includes('cansado') || lower.includes('preguiça') || lower.includes('sem')) {
    return aiResponses.motivação;
  }
  if (lower.includes('ponto') || lower.includes('nível') || lower.includes('elite')) {
    return aiResponses.pontos;
  }
  return aiResponses.default;
}

export default function IAChat() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'ai',
      text: 'Oi, Rafael! 💪 Sou seu personal trainer virtual. Você está com uma sequência incrível de 12 dias! Hoje é dia de treino. Posso te ajudar com treino, nutrição, motivação ou dúvidas sobre seus pontos. O que você precisa?',
      time: 'agora',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      role: 'user',
      text,
      time: 'agora',
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg: Message = {
        id: Date.now() + 1,
        role: 'ai',
        text: getAIResponse(text),
        time: 'agora',
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <MobileLayout>
      {/* Header */}
      <div className="px-5 pt-4 pb-3 border-b border-border flex items-center gap-3">
        <button
          onClick={() => navigate('/dashboard')}
          className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center"
        >
          <ChevronLeft size={20} className="text-foreground" />
        </button>
        <div className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <Bot size={20} className="text-primary-foreground" />
          </div>
          <div>
            <p className="text-foreground font-black text-sm">Nexora AI</p>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-muted-foreground text-xs">Personal trainer virtual</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-primary bg-opacity-15 px-2.5 py-1 rounded-full">
          <Zap size={12} className="text-primary" />
          <span className="text-primary text-xs font-bold">Pro</span>
        </div>
      </div>

      {/* Quick suggestions */}
      <div className="px-4 py-3 border-b border-border">
        <div className="flex gap-2 overflow-x-auto">
          {suggestions.map((s, i) => {
            const icons = [Dumbbell, Apple, TrendingUp, Zap];
            const Icon = icons[i];
            return (
              <button
                key={i}
                onClick={() => sendMessage(s)}
                className="flex-shrink-0 flex items-center gap-1.5 bg-secondary px-3 py-1.5 rounded-full text-xs font-semibold text-foreground whitespace-nowrap"
              >
                <Icon size={12} className="text-primary" />
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 px-4 py-4 space-y-4 overflow-y-auto" style={{ maxHeight: 'calc(844px - 280px)', minHeight: '300px' }}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            {/* Avatar */}
            <div
              className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-black ${
                msg.role === 'ai'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-foreground'
              }`}
            >
              {msg.role === 'ai' ? <Bot size={14} /> : <User size={14} />}
            </div>

            {/* Bubble */}
            <div
              className={`max-w-xs rounded-2xl px-4 py-3 ${
                msg.role === 'user'
                  ? 'bg-primary text-primary-foreground rounded-tr-sm'
                  : 'bg-card border border-border text-foreground rounded-tl-sm'
              }`}
            >
              <p className="text-sm leading-relaxed">{msg.text}</p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Bot size={14} className="text-primary-foreground" />
            </div>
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
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-border">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
            placeholder="Pergunte ao seu personal..."
            className="flex-1 h-12 bg-secondary border-border rounded-2xl text-foreground placeholder:text-muted-foreground text-sm"
          />
          <button
            onClick={() => sendMessage(input)}
            className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0"
          >
            <Send size={18} className="text-primary-foreground" />
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}
