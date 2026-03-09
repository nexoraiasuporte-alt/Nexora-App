import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const LOGO_URL = 'https://pub-c0bfb119504542e0b2e6ebc8f6b3b1df.r2.dev/user-uploads/user_35OdVWeyeILxxAPeIaNYaH9emCj/c1da2be1-e95c-44d0-b037-09a5d1b849dd.png';

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/onboarding');
    }, 7000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen w-full bg-background">
      <div className="flex flex-col items-center gap-4 animate-in fade-in duration-700">
        <img
          src={LOGO_URL}
          alt="Nexora"
          className="rounded-3xl shadow-lg"
          style={{ width: '180px', height: '180px', objectFit: 'cover' }}
        />

        <div className="flex gap-2 mt-6">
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
