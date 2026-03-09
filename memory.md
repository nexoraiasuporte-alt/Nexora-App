# Nexora - App de Fitness com IA e Gamificação

## Última iteração
Criado o app completo Nexora com todas as telas conforme especificação do usuário.

## Stack
- React + TypeScript + Vite + Tailwind CSS v4
- shadcn/ui + lucide-react + recharts + sonner

## Tema
- Dark fitness com verde Nexora como cor primária (oklch verde energético)
- Fonte Nunito

## Telas criadas (17 telas)
- / → SplashScreen (com redirect automático)
- /onboarding → 3 slides introdutórios
- /login → Login com Google/Apple/email
- /dashboard → Home com XP, missões, treino do dia
- /treino → Lista de exercícios com check
- /nutricao → Diário alimentar + scanner IA (simulado)
- /progresso → Gráficos de peso e evolução corporal
- /comunidade → Feed social com likes
- /missoes → Missões semanais e mensais com progresso
- /niveis → Bronze, Prata, Ouro, Elite com perks
- /carteira → Saldo de pontos e histórico
- /loja → Produtos resgatáveis por pontos
- /planos → Básico, Pro, Elite
- /ia → Chat com personal trainer IA
- /perfil → Perfil do usuário e configurações

## Arquitetura
- src/lib/nexora-data.ts → tipos e dados mock
- src/components/nexora/MobileLayout.tsx → layout com frame de celular + nav lateral
- src/pages/ → todas as páginas
