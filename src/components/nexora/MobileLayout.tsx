import { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  Dumbbell,
  UtensilsCrossed,
  TrendingUp,
  Bot,
  User,
  ChevronLeft,
} from 'lucide-react';

interface MobileLayoutProps {
  children: ReactNode;
  hideNav?: boolean;
}

const navItems = [
  { icon: Home, label: 'Início', path: '/dashboard' },
  { icon: Dumbbell, label: 'Treino', path: '/treino' },
  { icon: UtensilsCrossed, label: 'Nutri', path: '/nutri' },
  { icon: TrendingUp, label: 'Progresso', path: '/progresso' },
  { icon: Bot, label: 'Coach', path: '/coach' },
  { icon: User, label: 'Perfil', path: '/perfil' },
];

export function MobileLayout({ children, hideNav = false }: MobileLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex flex-col w-full min-h-screen bg-background">
      {/* Content area */}
      <div
        className="flex-1 overflow-y-auto overflow-x-hidden"
        style={{ paddingBottom: hideNav ? 0 : '76px' }}
      >
        {children}
      </div>

      {/* Bottom Tab Navigation - Futuristic */}
      {!hideNav && (
        <div
          className="fixed bottom-0 left-0 right-0 z-50"
          style={{
            paddingBottom: 'env(safe-area-inset-bottom, 8px)',
            background: 'oklch(0.09 0.010 264)',
            borderTop: '1px solid oklch(0.62 0.22 252 / 0.2)',
            boxShadow: '0 -4px 24px oklch(0.62 0.22 252 / 0.08)',
          }}
        >
          <div className="flex justify-around items-center h-16">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full relative"
                >
                  {/* Active indicator line at top */}
                  {isActive && (
                    <div
                      className="absolute top-0 left-1/2 -translate-x-1/2 h-0.5 w-8 rounded-full"
                      style={{
                        background: 'oklch(0.62 0.22 252)',
                        boxShadow: '0 0 8px oklch(0.62 0.22 252 / 0.8)',
                      }}
                    />
                  )}
                  <div
                    className={`flex items-center justify-center rounded-xl transition-all ${
                      isActive ? 'px-3 py-1' : 'px-2 py-1'
                    }`}
                    style={isActive ? {
                      background: 'oklch(0.62 0.22 252 / 0.12)',
                    } : {}}
                  >
                    <Icon
                      size={20}
                      strokeWidth={isActive ? 2.5 : 1.8}
                      style={isActive ? {
                        color: 'oklch(0.72 0.22 252)',
                        filter: 'drop-shadow(0 0 4px oklch(0.72 0.22 252 / 0.7))',
                      } : {
                        color: 'oklch(0.45 0.02 264)',
                      }}
                    />
                  </div>
                  <span
                    className="text-[10px] font-bold leading-none"
                    style={isActive ? {
                      color: 'oklch(0.72 0.22 252)',
                    } : {
                      color: 'oklch(0.45 0.02 264)',
                    }}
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
    <div
      className="flex items-center justify-between px-5 py-4 sticky top-0 z-10"
      style={{
        background: 'oklch(0.09 0.010 264)',
        borderBottom: '1px solid oklch(0.20 0.018 264)',
      }}
    >
      <div className="flex items-center gap-3">
        {onBack && (
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{
              background: 'oklch(0.16 0.015 264)',
              border: '1px solid oklch(0.62 0.22 252 / 0.2)',
            }}
          >
            <ChevronLeft size={18} style={{ color: 'oklch(0.72 0.22 252)' }} />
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
