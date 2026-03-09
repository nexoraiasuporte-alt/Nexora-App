import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap } from 'lucide-react';

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/onboarding');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen w-full bg-background">
      {/* Logo area */}
      <div className="flex flex-col items-center gap-6 animate-in fade-in duration-700">
        <div
          className="flex items-center justify-center rounded-3xl bg-primary shadow-lg"
          style={{ width: '96px', height: '96px' }}
        >
          <Zap size={52} className="text-primary-foreground" fill="currentColor" />
        </div>

        <div className="text-center">
          <h1
            className="text-6xl font-black text-foreground tracking-tight"
            style={{ letterSpacing: '-2px' }}
          >
            NEXORA
          </h1>
          <p className="text-muted-foreground text-sm font-medium mt-2 tracking-widest uppercase">
            Treine. Evolua. Ganhe.
          </p>
        </div>

        <div className="flex gap-2 mt-8">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-primary animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>

      <p className="absolute bottom-12 text-muted-foreground text-xs font-medium">
        Seu personal trainer com IA
      </p>
    </div>
  );
}
