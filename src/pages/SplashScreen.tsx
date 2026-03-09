import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap } from 'lucide-react';

const LOGO_URL = 'https://pub-c0bfb119504542e0b2e6ebc8f6b3b1df.r2.dev/user-uploads/user_35OdVWeyeILxxAPeIaNYaH9emCj/c1da2be1-e95c-44d0-b037-09a5d1b849dd.png';

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/onboarding');
    }, 4000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div
      className="relative flex flex-col items-center justify-center min-h-screen w-full"
      style={{ background: 'oklch(0.07 0.008 264)' }}
    >
      {/* Background tech grid lines */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(oklch(0.62 0.22 252) 1px, transparent 1px),
            linear-gradient(90deg, oklch(0.62 0.22 252) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Center glow orb behind logo */}
      <div
        className="absolute rounded-full"
        style={{
          width: '280px',
          height: '280px',
          background: 'oklch(0.62 0.22 252 / 0.06)',
          boxShadow: '0 0 80px oklch(0.62 0.22 252 / 0.15), 0 0 160px oklch(0.42 0.22 298 / 0.08)',
          filter: 'blur(20px)',
        }}
      />

      <div className="flex flex-col items-center gap-6 animate-in fade-in duration-1000 relative z-10">
        {/* Logo with neon ring */}
        <div className="relative">
          <div
            className="absolute -inset-3 rounded-3xl"
            style={{
              background: 'oklch(0.62 0.22 252 / 0.08)',
              boxShadow: '0 0 20px oklch(0.62 0.22 252 / 0.3), 0 0 40px oklch(0.42 0.22 298 / 0.15)',
              borderRadius: '28px',
            }}
          />
          <img
            src={LOGO_URL}
            alt="Nexora"
            className="relative rounded-3xl"
            style={{
              width: '140px',
              height: '140px',
              objectFit: 'cover',
              border: '1px solid oklch(0.62 0.22 252 / 0.4)',
            }}
          />
        </div>

        {/* Brand name */}
        <div className="text-center">
          <h1
            className="text-4xl font-black tracking-widest"
            style={{
              color: 'oklch(0.72 0.22 252)',
              textShadow: '0 0 20px oklch(0.72 0.22 252 / 0.5)',
              letterSpacing: '0.15em',
            }}
          >
            NEXORA
          </h1>
          <p
            className="text-xs font-semibold mt-1 tracking-widest uppercase"
            style={{
              color: 'oklch(0.62 0.24 298)',
              letterSpacing: '0.3em',
            }}
          >
            AI Fitness
          </p>
        </div>

        {/* Loading dots with neon */}
        <div className="flex gap-2 mt-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full animate-pulse"
              style={{
                background: i === 0
                  ? 'oklch(0.72 0.22 252)'
                  : i === 1
                  ? 'oklch(0.62 0.24 298)'
                  : 'oklch(0.72 0.22 252)',
                boxShadow: `0 0 6px ${i === 1 ? 'oklch(0.62 0.24 298 / 0.8)' : 'oklch(0.72 0.22 252 / 0.8)'}`,
                animationDelay: `${i * 0.25}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Bottom tagline */}
      <div className="absolute bottom-12 flex flex-col items-center gap-2">
        <div className="flex items-center gap-2">
          <Zap
            size={12}
            style={{
              color: 'oklch(0.72 0.22 252)',
              filter: 'drop-shadow(0 0 4px oklch(0.72 0.22 252 / 0.7))',
            }}
          />
          <p
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: 'oklch(0.45 0.02 264)' }}
          >
            Seu personal trainer com IA
          </p>
          <Zap
            size={12}
            style={{
              color: 'oklch(0.62 0.24 298)',
              filter: 'drop-shadow(0 0 4px oklch(0.62 0.24 298 / 0.7))',
            }}
          />
        </div>
      </div>
    </div>
  );
}
