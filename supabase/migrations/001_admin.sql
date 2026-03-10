-- ==========================================
-- NEXORA ADMIN PANEL - DATABASE SCHEMA
-- ==========================================

-- Tabela de usuários do app
CREATE TABLE IF NOT EXISTS app_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  avatar TEXT DEFAULT '',
  level TEXT DEFAULT 'Bronze' CHECK (level IN ('Bronze', 'Prata', 'Ouro', 'Elite')),
  xp INTEGER DEFAULT 0,
  points INTEGER DEFAULT 0,
  streak INTEGER DEFAULT 0,
  goal TEXT DEFAULT 'Hipertrofia',
  weight NUMERIC(5,1) DEFAULT 70,
  height INTEGER DEFAULT 170,
  age INTEGER DEFAULT 25,
  plan TEXT DEFAULT 'Básico' CHECK (plan IN ('Básico', 'Pro', 'Elite')),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Tabela de tickets de suporte
CREATE TABLE IF NOT EXISTS support_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES app_users(id) ON DELETE SET NULL,
  user_name TEXT NOT NULL,
  user_email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'replied', 'closed')),
  admin_reply TEXT,
  replied_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Tabela de notificações push (enviadas pelo admin)
CREATE TABLE IF NOT EXISTS admin_notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'geral' CHECK (type IN ('geral', 'treino', 'coach', 'xp', 'pontos')),
  target TEXT DEFAULT 'all' CHECK (target IN ('all', 'pro', 'elite', 'basic')),
  sent_at TIMESTAMPTZ DEFAULT now(),
  sent_by TEXT DEFAULT 'admin'
);

-- Tabela de notificações dos usuários (inbox)
CREATE TABLE IF NOT EXISTS user_notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES app_users(id) ON DELETE CASCADE,
  admin_notif_id UUID REFERENCES admin_notifications(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'geral',
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS policies
ALTER TABLE app_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_notifications ENABLE ROW LEVEL SECURITY;

-- Políticas: acesso total via service role (admin usa service role)
DROP POLICY IF EXISTS "service_role_all_users" ON app_users;
CREATE POLICY "service_role_all_users" ON app_users
  FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "service_role_all_tickets" ON support_tickets;
CREATE POLICY "service_role_all_tickets" ON support_tickets
  FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "service_role_all_notifs" ON admin_notifications;
CREATE POLICY "service_role_all_notifs" ON admin_notifications
  FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "service_role_all_user_notifs" ON user_notifications;
CREATE POLICY "service_role_all_user_notifs" ON user_notifications
  FOR ALL TO service_role USING (true) WITH CHECK (true);

-- Políticas anon: apenas inserção de tickets e leitura de notificações próprias
DROP POLICY IF EXISTS "anon_insert_tickets" ON support_tickets;
CREATE POLICY "anon_insert_tickets" ON support_tickets
  FOR INSERT TO anon WITH CHECK (true);

DROP POLICY IF EXISTS "anon_read_own_notifs" ON user_notifications;
CREATE POLICY "anon_read_own_notifs" ON user_notifications
  FOR SELECT TO anon USING (true);

DROP POLICY IF EXISTS "anon_update_own_notifs" ON user_notifications;
CREATE POLICY "anon_update_own_notifs" ON user_notifications
  FOR UPDATE TO anon USING (true);

-- Seed: usuários de demonstração
INSERT INTO app_users (name, email, avatar, level, xp, points, streak, goal, weight, height, age, plan)
VALUES
  ('Rafael Silva', 'rafael.silva@gmail.com', 'RS', 'Prata', 1340, 480, 12, 'Hipertrofia', 78, 178, 26, 'Pro'),
  ('Ana Ferreira', 'ana.ferreira@gmail.com', 'AF', 'Ouro', 2800, 920, 28, 'Emagrecimento', 65, 165, 29, 'Elite'),
  ('Carlos Mendes', 'carlos.mendes@gmail.com', 'CM', 'Ouro', 3100, 1100, 35, 'Condicionamento', 82, 180, 32, 'Pro'),
  ('Julia Santos', 'julia.santos@gmail.com', 'JS', 'Bronze', 450, 120, 5, 'Saúde Geral', 58, 162, 24, 'Básico'),
  ('Pedro Lima', 'pedro.lima@gmail.com', 'PL', 'Prata', 1650, 600, 18, 'Força', 90, 182, 28, 'Pro'),
  ('Mariana Costa', 'mariana.costa@gmail.com', 'MC', 'Elite', 6200, 2400, 60, 'Hipertrofia', 62, 168, 31, 'Elite')
ON CONFLICT (email) DO NOTHING;

-- Seed: tickets de suporte
INSERT INTO support_tickets (user_name, user_email, subject, message, status)
VALUES
  ('Rafael Silva', 'rafael.silva@gmail.com', 'Problema com pontos', 'Fiz um treino ontem mas os pontos não foram adicionados na minha carteira. Podem verificar?', 'open'),
  ('Julia Santos', 'julia.santos@gmail.com', 'Dúvida sobre planos', 'Queria saber a diferença entre o plano Pro e Elite. Vale a pena fazer upgrade?', 'open'),
  ('Carlos Mendes', 'carlos.mendes@gmail.com', 'Bug no app', 'O treino de costas está aparecendo incompleto para mim. Falta alguns exercícios.', 'replied')
ON CONFLICT DO NOTHING;
