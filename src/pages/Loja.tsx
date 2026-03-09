import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ShoppingBag, Lock, Wallet, CheckCircle2, Star } from 'lucide-react';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { storeItems, mockUser, getLevelColor } from '@/lib/nexora-data';
import { toast } from 'sonner';

const categories = ['Todos', 'Desconto', 'Produto', 'Suplemento'];

const levelOrder = ['Bronze', 'Prata', 'Ouro', 'Elite'];

function canRedeem(itemLevel: string, userLevel: string): boolean {
  return levelOrder.indexOf(userLevel) >= levelOrder.indexOf(itemLevel);
}

export default function Loja() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [userPoints, setUserPoints] = useState(mockUser.points);
  const [redeemedItems, setRedeemedItems] = useState<string[]>([]);

  const filtered = storeItems.filter(
    (item) => activeCategory === 'Todos' || item.category === activeCategory
  );

  const handleRedeem = (item: typeof storeItems[0]) => {
    if (!canRedeem(item.minLevel, mockUser.level)) {
      toast.error(`Necessário nível ${item.minLevel} para resgatar`);
      return;
    }
    if (userPoints < item.cost) {
      toast.error(`Pontos insuficientes. Você tem ${userPoints} pts`);
      return;
    }
    setUserPoints((p) => p - item.cost);
    setRedeemedItems((prev) => [...prev, item.id]);
    toast.success(`${item.name} resgatado com sucesso!`, {
      description: 'Você receberá por email em até 3 dias úteis.',
    });
  };

  return (
    <MobileLayout>
      {/* Header */}
      <div className="px-5 pt-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center"
          >
            <ChevronLeft size={20} className="text-foreground" />
          </button>
          <div>
            <h1 className="text-lg font-black text-foreground">Loja</h1>
            <p className="text-xs text-muted-foreground">Troque seus pontos</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-card border border-border px-3 py-2 rounded-full">
          <Wallet size={14} className="text-primary" />
          <span className="text-foreground font-black text-sm">{userPoints} pts</span>
        </div>
      </div>

      {/* My level badge */}
      <div className="mx-5 mt-4 bg-card rounded-2xl p-3 border border-border flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${getLevelColor(mockUser.level)}20` }}
        >
          <Star size={20} fill={getLevelColor(mockUser.level)} color={getLevelColor(mockUser.level)} />
        </div>
        <div className="flex-1">
          <p className="text-foreground font-bold text-sm">Nível {mockUser.level}</p>
          <p className="text-muted-foreground text-xs">Itens disponíveis para seu nível</p>
        </div>
        <button
          onClick={() => navigate('/niveis')}
          className="text-primary text-xs font-bold"
        >
          Evoluir
        </button>
      </div>

      {/* Categories */}
      <div className="px-5 mt-4">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-muted-foreground border border-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Items grid */}
      <div className="px-5 mt-4 mb-6">
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((item) => {
            const locked = !canRedeem(item.minLevel, mockUser.level);
            const redeemed = redeemedItems.includes(item.id);
            const affordable = userPoints >= item.cost;

            return (
              <div
                key={item.id}
                className={`bg-card rounded-2xl border overflow-hidden ${
                  locked ? 'border-border opacity-60' : 'border-border'
                }`}
              >
                {/* Item image area */}
                <div className="h-24 bg-secondary flex items-center justify-center relative">
                  <span style={{ fontSize: '40px' }}>{item.image}</span>
                  {locked && (
                    <div className="absolute inset-0 bg-background bg-opacity-60 flex items-center justify-center">
                      <div className="flex flex-col items-center gap-1">
                        <Lock size={20} className="text-muted-foreground" />
                        <span
                          className="text-xs font-bold px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: `${getLevelColor(item.minLevel)}20`, color: getLevelColor(item.minLevel) }}
                        >
                          {item.minLevel}
                        </span>
                      </div>
                    </div>
                  )}
                  {redeemed && (
                    <div className="absolute top-2 right-2">
                      <CheckCircle2 size={18} className="text-primary" />
                    </div>
                  )}
                </div>

                {/* Item info */}
                <div className="p-3">
                  <p className="text-foreground font-bold text-sm leading-tight">{item.name}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1">
                      <Wallet size={12} className="text-primary" />
                      <span className="text-primary font-black text-sm">{item.cost}</span>
                    </div>
                    <button
                      onClick={() => handleRedeem(item)}
                      disabled={locked || redeemed}
                      className={`text-xs font-bold px-3 py-1.5 rounded-full transition-all ${
                        redeemed
                          ? 'bg-secondary text-muted-foreground'
                          : locked
                          ? 'bg-secondary text-muted-foreground'
                          : affordable
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-secondary text-muted-foreground border border-border'
                      }`}
                    >
                      {redeemed ? 'Resgatado' : locked ? 'Bloq.' : affordable ? 'Resgatar' : 'Sem pts'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Info */}
        <div className="mt-4 bg-card rounded-2xl p-4 border border-border">
          <div className="flex items-center gap-2 mb-2">
            <ShoppingBag size={16} className="text-primary" />
            <p className="text-foreground font-bold text-sm">Como funciona?</p>
          </div>
          <p className="text-muted-foreground text-xs leading-relaxed">
            Treine consistentemente para acumular pontos. Com 600 pts/mês você pode resgatar produtos físicos em 3 a 8 meses de dedicação.
          </p>
        </div>
      </div>
    </MobileLayout>
  );
}
