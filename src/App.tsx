import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';

import SplashScreen from './pages/SplashScreen';
import Onboarding from './pages/Onboarding';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Treino from './pages/Treino';
import Nutricao from './pages/Nutricao';
import Progresso from './pages/Progresso';
import Comunidade from './pages/Comunidade';
import Missoes from './pages/Missoes';
import Niveis from './pages/Niveis';
import Carteira from './pages/Carteira';
import Loja from './pages/Loja';
import Planos from './pages/Planos';
import IAChat from './pages/IAChat';
import Coach from './pages/Coach';
import NutriIA from './pages/NutriIA';
import Perfil from './pages/Perfil';
import QuizCraft from './pages/QuizCraft';
import Notificacoes from './pages/Notificacoes';
import Privacidade from './pages/Privacidade';
import Suporte from './pages/Suporte';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

export function App() {
  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: 'var(--card)',
            color: 'var(--foreground)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            fontFamily: 'Nunito, sans-serif',
            fontWeight: '600',
          },
        }}
      />
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/quiz" element={<QuizCraft />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/treino" element={<Treino />} />
        <Route path="/nutricao" element={<Nutricao />} />
        <Route path="/progresso" element={<Progresso />} />
        <Route path="/comunidade" element={<Comunidade />} />
        <Route path="/missoes" element={<Missoes />} />
        <Route path="/niveis" element={<Niveis />} />
        <Route path="/carteira" element={<Carteira />} />
        <Route path="/loja" element={<Loja />} />
        <Route path="/planos" element={<Planos />} />
        <Route path="/ia" element={<IAChat />} />
        <Route path="/coach" element={<Coach />} />
        <Route path="/nutri" element={<NutriIA />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/notificacoes" element={<Notificacoes />} />
        <Route path="/privacidade" element={<Privacidade />} />
        <Route path="/suporte" element={<Suporte />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
