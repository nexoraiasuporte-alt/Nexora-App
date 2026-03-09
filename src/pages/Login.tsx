import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Zap } from 'lucide-react';
import { Input } from '@/components/ui/input';

const LOGO_URL = 'https://pub-c0bfb119504542e0b2e6ebc8f6b3b1df.r2.dev/user-uploads/user_35OdVWeyeILxxAPeIaNYaH9emCj/c1da2be1-e95c-44d0-b037-09a5d1b849dd.png';

export default function Login() {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    navigate('/dashboard');
  };

  return (
    <div
      className="flex flex-col min-h-screen w-full"
      style={{ background: 'oklch(0.07 0.008 264)' }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(oklch(0.62 0.22 252) 1px, transparent 1px),
            linear-gradient(90deg, oklch(0.62 0.22 252) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Header */}
      <div className="flex flex-col items-center pt-14 pb-8 px-6 relative z-10">
        {/* Glow behind logo */}
        <div className="relative mb-4">
          <div
            className="absolute -inset-4 rounded-3xl"
            style={{
              background: 'oklch(0.62 0.22 252 / 0.06)',
              boxShadow: '0 0 30px oklch(0.62 0.22 252 / 0.2), 0 0 60px oklch(0.42 0.22 298 / 0.1)',
              filter: 'blur(8px)',
            }}
          />
          <img
            src={LOGO_URL}
            alt="Nexora"
            className="relative rounded-2xl"
            style={{
              width: '72px',
              height: '72px',
              objectFit: 'cover',
              border: '1px solid oklch(0.62 0.22 252 / 0.35)',
            }}
          />
        </div>

        <h1
          className="text-2xl font-black tracking-widest mb-1"
          style={{
            color: 'oklch(0.72 0.22 252)',
            textShadow: '0 0 16px oklch(0.72 0.22 252 / 0.4)',
            letterSpacing: '0.12em',
          }}
        >
          NEXORA
        </h1>
        <p
          className="text-xs font-semibold tracking-widest uppercase"
          style={{ color: 'oklch(0.45 0.02 264)' }}
        >
          Treine. Evolua. Ganhe Recompensas.
        </p>
      </div>

      {/* Form */}
      <div className="flex-1 px-6 flex flex-col relative z-10">
        <h2 className="text-xl font-black text-foreground mb-6">Entrar na conta</h2>

        <div className="space-y-4">
          <div className="relative">
            <Mail
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2"
              style={{ color: 'oklch(0.62 0.22 252)' }}
            />
            <Input
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-14 pl-12 rounded-2xl text-base placeholder:text-muted-foreground"
              style={{
                background: 'oklch(0.13 0.013 264)',
                border: '1px solid oklch(0.62 0.22 252 / 0.2)',
                color: 'oklch(0.97 0 0)',
              }}
            />
          </div>

          <div className="relative">
            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2"
              style={{ color: 'oklch(0.42 0.22 298)' }}
            />
            <Input
              type={showPass ? 'text' : 'password'}
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-14 pl-12 pr-12 rounded-2xl text-base placeholder:text-muted-foreground"
              style={{
                background: 'oklch(0.13 0.013 264)',
                border: '1px solid oklch(0.42 0.22 298 / 0.2)',
                color: 'oklch(0.97 0 0)',
              }}
            />
            <button
              onClick={() => setShowPass(!showPass)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button
            className="text-sm font-semibold self-end block text-right w-full"
            style={{ color: 'oklch(0.72 0.22 252)' }}
          >
            Esqueceu a senha?
          </button>
        </div>

        {/* CTA Button */}
        <button
          onClick={handleLogin}
          className="w-full h-14 text-base font-black rounded-2xl mt-6 flex items-center justify-center gap-2 transition-all active:scale-95"
          style={{
            background: 'oklch(0.62 0.22 252)',
            color: 'oklch(0.97 0 0)',
            boxShadow: '0 0 20px oklch(0.62 0.22 252 / 0.35), 0 4px 16px oklch(0.62 0.22 252 / 0.2)',
          }}
        >
          <Zap size={18} fill="currentColor" />
          Entrar
        </button>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div
            className="flex-1 h-px"
            style={{ background: 'oklch(0.20 0.018 264)' }}
          />
          <span className="text-muted-foreground text-sm">ou entre com</span>
          <div
            className="flex-1 h-px"
            style={{ background: 'oklch(0.20 0.018 264)' }}
          />
        </div>

        {/* Social login */}
        <div className="flex gap-3">
          {['Google', 'Apple'].map((provider) => (
            <button
              key={provider}
              onClick={() => navigate('/dashboard')}
              className="flex-1 h-14 rounded-2xl flex items-center justify-center gap-2 font-semibold text-foreground text-sm transition-all active:scale-95"
              style={{
                background: 'oklch(0.13 0.013 264)',
                border: '1px solid oklch(0.20 0.018 264)',
              }}
            >
              {provider === 'Google' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
              )}
              {provider}
            </button>
          ))}
        </div>

        <p className="text-center text-muted-foreground text-sm mt-8 pb-10">
          Não tem conta?{' '}
          <button
            onClick={() => navigate('/dashboard')}
            className="font-black"
            style={{ color: 'oklch(0.72 0.22 252)' }}
          >
            Criar agora
          </button>
        </p>
      </div>
    </div>
  );
}
