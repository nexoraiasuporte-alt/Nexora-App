import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

const ADMIN_EMAIL = 'nexora.iasuporte@gmail.com';
const ADMIN_PASSWORD = 'nexora';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      toast.error('Preencha email e senha');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        sessionStorage.setItem('nexora_admin', 'true');
        navigate('/admin/dashboard');
      } else {
        toast.error('Credenciais inválidas');
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div
      className="flex flex-col min-h-screen w-full items-center justify-center px-6"
      style={{ background: 'oklch(0.07 0.008 264)' }}
    >
      {/* Grid bg */}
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

      <div className="relative z-10 w-full max-w-sm">
        {/* Icon */}
        <div className="flex flex-col items-center mb-8">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
            style={{
              background: 'oklch(0.13 0.013 264)',
              border: '1px solid oklch(0.62 0.22 252 / 0.3)',
              boxShadow: '0 0 20px oklch(0.62 0.22 252 / 0.15)',
            }}
          >
            <ShieldCheck size={28} style={{ color: 'oklch(0.72 0.22 252)' }} />
          </div>
          <h1 className="text-2xl font-black text-foreground">Admin</h1>
          <p className="text-muted-foreground text-sm mt-1">Painel de Controle Nexora</p>
        </div>

        {/* Form */}
        <div className="space-y-3">
          <div className="relative">
            <Mail
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'oklch(0.62 0.22 252)' }}
            />
            <Input
              type="email"
              placeholder="Email do admin"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              className="h-14 pl-11 rounded-2xl text-sm"
              style={{
                background: 'oklch(0.13 0.013 264)',
                border: '1px solid oklch(0.62 0.22 252 / 0.2)',
                color: 'oklch(0.97 0 0)',
              }}
            />
          </div>

          <div className="relative">
            <Lock
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'oklch(0.42 0.22 298)' }}
            />
            <Input
              type={showPass ? 'text' : 'password'}
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              className="h-14 pl-11 pr-12 rounded-2xl text-sm"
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
              {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full h-14 rounded-2xl font-black text-base flex items-center justify-center gap-2 transition-all active:scale-95 mt-2"
            style={{
              background: loading ? 'oklch(0.45 0.15 252)' : 'oklch(0.62 0.22 252)',
              color: 'oklch(0.97 0 0)',
              boxShadow: '0 0 20px oklch(0.62 0.22 252 / 0.3)',
            }}
          >
            {loading ? 'Verificando...' : 'Entrar no Painel'}
          </button>
        </div>

        <p className="text-center text-muted-foreground text-xs mt-6">
          Acesso restrito a administradores
        </p>
      </div>
    </div>
  );
}
