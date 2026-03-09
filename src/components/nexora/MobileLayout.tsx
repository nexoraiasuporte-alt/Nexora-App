import { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  Dumbbell,
  UtensilsCrossed,
  TrendingUp,
  Bot,
  User,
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
        style={{ paddingBottom: hideNav ? 0 : '72px' }}
      >
        {children}
      </div>

      {/* Bottom Tab Navigation */}
      {!hideNav && (
        <div
          className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50"
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 8px)' }}
        >
          <div className="flex justify-around items-center h-16">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full"
                >
                  <div
                    className={`flex items-center justify-center rounded-xl transition-all ${
                      isActive ? 'bg-primary bg-opacity-15 px-3 py-1' : 'px-2 py-1'
                    }`}
                  >
                    <Icon
                      size={20}
                      className={isActive ? 'text-primary' : 'text-muted-foreground'}
                      strokeWidth={isActive ? 2.5 : 1.8}
                    />
                  </div>
                  <span
                    className={`text-[10px] font-bold leading-none ${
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
    <div className="flex items-center justify-between px-5 py-4 bg-background sticky top-0 z-10">
      <div className="flex items-center gap-3">
        {onBack && (
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center"
          >
            <span className="text-foreground text-xl leading-none font-bold">‹</span>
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
