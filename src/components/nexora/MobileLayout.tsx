import { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  Dumbbell,
  UtensilsCrossed,
  Users,
  User,
  Target,
  Trophy,
  ShoppingBag,
  Wallet,
  Bot,
  TrendingUp,
} from 'lucide-react';

interface MobileLayoutProps {
  children: ReactNode;
  title?: string;
  hideNav?: boolean;
  showBack?: boolean;
}

const navItems = [
  { icon: Home, label: 'Início', path: '/dashboard' },
  { icon: Dumbbell, label: 'Treino', path: '/treino' },
  { icon: UtensilsCrossed, label: 'Nutrição', path: '/nutricao' },
  { icon: Target, label: 'Missões', path: '/missoes' },
  { icon: Users, label: 'Social', path: '/comunidade' },
];

export function MobileLayout({ children, hideNav = false }: MobileLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      {/* Phone frame */}
      <div
        className="relative bg-background overflow-hidden flex flex-col"
        style={{
          width: '390px',
          height: '844px',
          borderRadius: '40px',
          boxShadow: '0 0 0 2px rgba(255,255,255,0.08), 0 30px 80px rgba(0,0,0,0.8)',
        }}
      >
        {/* Status bar */}
        <div className="flex justify-between items-center px-8 pt-3 pb-1 flex-shrink-0">
          <span className="text-xs font-bold text-foreground">9:41</span>
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 bg-black rounded-b-2xl"
            style={{ width: '120px', height: '32px' }}
          />
          <div className="flex gap-1 items-center">
            <div className="flex gap-0.5">
              <div className="w-1 h-2 bg-foreground rounded-sm opacity-40" />
              <div className="w-1 h-2.5 bg-foreground rounded-sm opacity-60" />
              <div className="w-1 h-3 bg-foreground rounded-sm opacity-80" />
              <div className="w-1 h-3.5 bg-foreground rounded-sm" />
            </div>
            <div className="w-4 h-2.5 border border-foreground rounded-sm ml-1 flex items-center pr-0.5">
              <div className="w-2.5 h-1.5 bg-primary rounded-xs ml-0.5" />
            </div>
          </div>
        </div>

        {/* Content area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          {children}
        </div>

        {/* Bottom navigation */}
        {!hideNav && (
          <div
            className="flex-shrink-0 border-t border-border bg-card"
            style={{ paddingBottom: '16px' }}
          >
            <div className="flex justify-around items-center pt-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className="flex flex-col items-center gap-1 px-3 py-1"
                  >
                    <Icon
                      size={22}
                      className={isActive ? 'text-primary' : 'text-muted-foreground'}
                      strokeWidth={isActive ? 2.5 : 1.8}
                    />
                    <span
                      className={`text-xs font-semibold ${
                        isActive ? 'text-primary' : 'text-muted-foreground'
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Side quick nav (outside phone) */}
      <div className="ml-4 flex flex-col gap-2">
        {[
          { icon: TrendingUp, label: 'Progresso', path: '/progresso' },
          { icon: Trophy, label: 'Níveis', path: '/niveis' },
          { icon: Wallet, label: 'Carteira', path: '/carteira' },
          { icon: ShoppingBag, label: 'Loja', path: '/loja' },
          { icon: Bot, label: 'IA Chat', path: '/ia' },
          { icon: User, label: 'Perfil', path: '/perfil' },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1 p-2.5 rounded-xl transition-all ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-muted-foreground hover:text-foreground hover:bg-secondary'
              }`}
              style={{ width: '56px' }}
              title={item.label}
            >
              <Icon size={18} />
              <span className="text-xs font-semibold leading-tight text-center">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  right,
  onBack,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  onBack?: () => void;
}) {
  const navigate = useNavigate();
  return (
    <div className="flex items-center justify-between px-5 py-4">
      <div className="flex items-center gap-3">
        {onBack && (
          <button
            onClick={() => navigate(-1)}
            className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center"
          >
            <span className="text-foreground text-lg leading-none">‹</span>
          </button>
        )}
        <div>
          <h1 className="text-lg font-black text-foreground">{title}</h1>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        </div>
      </div>
      {right && <div>{right}</div>}
    </div>
  );
}
