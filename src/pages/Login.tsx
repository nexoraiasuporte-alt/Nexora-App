import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Zap, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Login() {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    navigate('/dashboard');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div
        className="relative bg-background flex flex-col overflow-hidden"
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
          <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-black rounded-b-2xl" style={{ width: '120px', height: '32px' }} />
          <div className="flex gap-0.5">
            <div className="w-1 h-2 bg-foreground rounded-sm opacity-40" />
            <div className="w-1 h-2.5 bg-foreground rounded-sm opacity-60" />
            <div className="w-1 h-3 bg-foreground rounded-sm opacity-80" />
            <div className="w-1 h-3.5 bg-foreground rounded-sm" />
          </div>
        </div>

        {/* Header */}
        <div className="flex flex-col items-center pt-10 pb-8">
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center justify-center rounded-2xl bg-primary" style={{ width: '44px', height: '44px' }}>
              <Zap size={24} className="text-primary-foreground" fill="currentColor" />
            </div>
            <span className="text-2xl font-black text-foreground tracking-tight">NEXORA</span>
          </div>
          <p className="text-muted-foreground text-sm font-medium">Treine. Evolua. Ganhe Recompensas.</p>
        </div>

        {/* Form */}
        <div className="flex-1 px-6 flex flex-col">
          <h2 className="text-2xl font-black text-foreground mb-6">Entrar na conta</h2>

          <div className="space-y-4">
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-14 pl-12 bg-secondary border-border rounded-2xl text-foreground placeholder:text-muted-foreground text-base"
              />
            </div>

            <div className="relative">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                type={showPass ? 'text' : 'password'}
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-14 pl-12 pr-12 bg-secondary border-border rounded-2xl text-foreground placeholder:text-muted-foreground text-base"
              />
              <button
                onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <button className="text-primary text-sm font-semibold self-end block text-right w-full">
              Esqueceu a senha?
            </button>
          </div>

          <Button
            onClick={handleLogin}
            className="w-full h-14 text-base font-bold rounded-2xl bg-primary text-primary-foreground mt-6"
          >
            Entrar
          </Button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-muted-foreground text-sm">ou entre com</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Social login */}
          <div className="flex gap-3">
            {['Google', 'Apple'].map((provider) => (
              <button
                key={provider}
                onClick={() => navigate('/dashboard')}
                className="flex-1 h-14 bg-secondary border border-border rounded-2xl flex items-center justify-center gap-2 font-semibold text-foreground text-sm"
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

          <p className="text-center text-muted-foreground text-sm mt-8">
            Não tem conta?{' '}
            <button onClick={() => navigate('/dashboard')} className="text-primary font-bold">
              Criar agora
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
