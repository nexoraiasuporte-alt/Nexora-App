// Nexora App Data & Types

export interface User {
  name: string;
  avatar: string;
  level: 'Bronze' | 'Prata' | 'Ouro' | 'Elite';
  xp: number;
  points: number;
  streak: number;
  goal: string;
  weight: number;
  height: number;
  age: number;
  plan: 'Básico' | 'Pro' | 'Elite';
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  muscle: string;
  done: boolean;
}

export interface Workout {
  id: string;
  name: string;
  duration: number;
  exercises: Exercise[];
  xpReward: number;
  pointsReward: number;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  type: 'weekly' | 'monthly';
  progress: number;
  target: number;
  reward: number;
  rewardType: 'points' | 'xp';
  completed: boolean;
}

export interface StoreItem {
  id: string;
  name: string;
  cost: number;
  category: string;
  minLevel: 'Bronze' | 'Prata' | 'Ouro' | 'Elite';
  image: string;
}

export interface Post {
  id: string;
  user: string;
  avatar: string;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  time: string;
  liked: boolean;
}

export const mockUser: User = {
  name: 'Rafael Silva',
  avatar: 'RS',
  level: 'Prata',
  xp: 1340,
  points: 480,
  streak: 12,
  goal: 'Hipertrofia',
  weight: 78,
  height: 178,
  age: 26,
  plan: 'Pro',
};

export const levelProgress = {
  Bronze: { min: 0, max: 800 },
  Prata: { min: 800, max: 2500 },
  Ouro: { min: 2500, max: 5000 },
  Elite: { min: 5000, max: 10000 },
};

export const todayWorkout: Workout = {
  id: '1',
  name: 'Peito + Tríceps',
  duration: 55,
  xpReward: 35,
  pointsReward: 23,
  exercises: [
    { name: 'Supino Reto', sets: 4, reps: '8-12', rest: '90s', muscle: 'Peitoral', done: true },
    { name: 'Supino Inclinado', sets: 3, reps: '10-12', rest: '75s', muscle: 'Peitoral Superior', done: true },
    { name: 'Crucifixo', sets: 3, reps: '12-15', rest: '60s', muscle: 'Peitoral', done: false },
    { name: 'Tríceps Corda', sets: 4, reps: '12-15', rest: '60s', muscle: 'Tríceps', done: false },
    { name: 'Tríceps Francês', sets: 3, reps: '10-12', rest: '60s', muscle: 'Tríceps', done: false },
    { name: 'Paralelas', sets: 3, reps: 'Falha', rest: '90s', muscle: 'Tríceps/Peitoral', done: false },
  ],
};

export const missions: Mission[] = [
  {
    id: '1',
    title: 'Guerreiro Semanal',
    description: 'Treinar 3 vezes essa semana',
    type: 'weekly',
    progress: 2,
    target: 3,
    reward: 20,
    rewardType: 'points',
    completed: false,
  },
  {
    id: '2',
    title: 'Proteína em Dia',
    description: 'Bater a meta de proteína 5 dias seguidos',
    type: 'weekly',
    progress: 3,
    target: 5,
    reward: 15,
    rewardType: 'points',
    completed: false,
  },
  {
    id: '3',
    title: 'Diário Alimentar',
    description: 'Registrar refeições hoje',
    type: 'weekly',
    progress: 2,
    target: 3,
    reward: 5,
    rewardType: 'points',
    completed: false,
  },
  {
    id: '4',
    title: 'Maratonista do Mês',
    description: 'Completar 15 treinos esse mês',
    type: 'monthly',
    progress: 8,
    target: 15,
    reward: 80,
    rewardType: 'points',
    completed: false,
  },
  {
    id: '5',
    title: 'Sequência Perfeita',
    description: 'Treinar 5 dias seguidos',
    type: 'weekly',
    progress: 2,
    target: 5,
    reward: 40,
    rewardType: 'xp',
    completed: false,
  },
];

export const storeItems: StoreItem[] = [
  { id: '1', name: '10% de Desconto', cost: 400, category: 'Desconto', minLevel: 'Bronze', image: '🏷️' },
  { id: '2', name: '20% de Desconto', cost: 800, category: 'Desconto', minLevel: 'Prata', image: '🏷️' },
  { id: '3', name: '30% de Desconto', cost: 1200, category: 'Desconto', minLevel: 'Prata', image: '🏷️' },
  { id: '4', name: 'Camiseta Nexora', cost: 2000, category: 'Produto', minLevel: 'Prata', image: '👕' },
  { id: '5', name: 'Coqueteleira', cost: 2500, category: 'Produto', minLevel: 'Ouro', image: '🥤' },
  { id: '6', name: 'Faixa Elástica', cost: 3000, category: 'Produto', minLevel: 'Ouro', image: '💪' },
  { id: '7', name: 'Whey Protein 1kg', cost: 5000, category: 'Suplemento', minLevel: 'Elite', image: '🥛' },
  { id: '8', name: 'Pré-Treino', cost: 5000, category: 'Suplemento', minLevel: 'Elite', image: '⚡' },
  { id: '9', name: '50% de Desconto', cost: 5000, category: 'Desconto', minLevel: 'Elite', image: '🏷️' },
];

export const communityPosts: Post[] = [
  {
    id: '1',
    user: 'Ana Ferreira',
    avatar: 'AF',
    image: '',
    caption: '3 meses de treino consistente! -8kg e muito mais disposição. Nexora transformou minha rotina! 💪',
    likes: 142,
    comments: 28,
    time: '2h atrás',
    liked: false,
  },
  {
    id: '2',
    user: 'Carlos Mendes',
    avatar: 'CM',
    image: '',
    caption: 'Atingi o nível Ouro hoje! Já são 6 meses de dedicação. Próxima meta: Elite! 🏆',
    likes: 89,
    comments: 15,
    time: '4h atrás',
    liked: true,
  },
  {
    id: '3',
    user: 'Julia Santos',
    avatar: 'JS',
    image: '',
    caption: 'Missão semanal concluída! +20 pontos na carteira. A loja tá me esperando haha 🛒',
    likes: 67,
    comments: 9,
    time: '6h atrás',
    liked: false,
  },
];

export const weeklyProgress = [
  { day: 'Seg', treinos: 1, calorias: 2100 },
  { day: 'Ter', treinos: 1, calorias: 1950 },
  { day: 'Qua', treinos: 0, calorias: 2200 },
  { day: 'Qui', treinos: 1, calorias: 2050 },
  { day: 'Sex', treinos: 0, calorias: 1800 },
  { day: 'Sáb', treinos: 1, calorias: 2300 },
  { day: 'Dom', treinos: 0, calorias: 1900 },
];

export const weightHistory = [
  { week: 'Sem 1', peso: 82 },
  { week: 'Sem 2', peso: 81.2 },
  { week: 'Sem 3', peso: 80.5 },
  { week: 'Sem 4', peso: 79.8 },
  { week: 'Sem 5', peso: 79.1 },
  { week: 'Sem 6', peso: 78.4 },
  { week: 'Sem 7', peso: 78 },
];

export const pointsHistory = [
  { date: '01/03', action: 'Treino concluído', points: 23, type: 'earn' },
  { date: '01/03', action: 'Registro alimentar', points: 2, type: 'earn' },
  { date: '02/03', action: 'Meta proteica', points: 5, type: 'earn' },
  { date: '02/03', action: 'Treino concluído', points: 23, type: 'earn' },
  { date: '03/03', action: 'Resgate desconto 10%', points: -400, type: 'spend' },
  { date: '04/03', action: 'Missão semanal', points: 20, type: 'earn' },
  { date: '05/03', action: 'Treino concluído', points: 23, type: 'earn' },
];

export const getLevelColor = (level: string) => {
  switch (level) {
    case 'Bronze': return '#cd7f32';
    case 'Prata': return '#c0c0c0';
    case 'Ouro': return '#ffd700';
    case 'Elite': return '#00e676';
    default: return '#c0c0c0';
  }
};

export const getLevelNext = (level: string): string => {
  switch (level) {
    case 'Bronze': return 'Prata';
    case 'Prata': return 'Ouro';
    case 'Ouro': return 'Elite';
    default: return 'Elite';
  }
};

export const getXpForLevel = (level: string): number => {
  return levelProgress[level as keyof typeof levelProgress]?.max || 10000;
};

export const getXpMin = (level: string): number => {
  return levelProgress[level as keyof typeof levelProgress]?.min || 0;
};
