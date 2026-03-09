export type QuestionType = 'single' | 'scale' | 'scroll-picker' | 'body-shape' | 'gender' | 'image-choice';

export interface Answer {
  id: string;
  label: string;
  image?: string;
  value?: number | string;
}

export interface Question {
  id: string;
  question: string;
  subtitle?: string;
  type: QuestionType;
  answers?: Answer[];
  min?: number;
  max?: number;
  unit?: string;
  step?: number;
  headerImage?: string;
}

export interface QuizResult {
  id: string;
  title: string;
  description: string;
  bmr?: string;
  recommendation: string;
  plan: string[];
}

export const questions: Question[] = [
  {
    id: 'gender',
    question: 'Qual é o seu gênero?',
    subtitle: 'Vamos personalizar seu plano com base no seu gênero',
    type: 'gender',
    answers: [
      { id: 'male', label: 'Masculino', image: 'male' },
      { id: 'female', label: 'Feminino', image: 'female' },
    ],
  },
  {
    id: 'goal',
    question: 'Qual é o seu principal objetivo?',
    subtitle: 'Escolha seu objetivo principal de fitness',
    type: 'single',
    headerImage: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    answers: [
      { id: 'lose_weight', label: 'Perder peso' },
      { id: 'build_muscle', label: 'Ganhar músculo' },
      { id: 'get_fit', label: 'Melhorar condicionamento' },
      { id: 'improve_health', label: 'Melhorar a saúde' },
    ],
  },
  {
    id: 'current_body',
    question: 'Qual é o seu tipo de corpo atual?',
    subtitle: 'Selecione a opção que melhor representa sua forma atual',
    type: 'body-shape',
    answers: [
      { id: 'slim', label: 'Magro(a)', value: 'slim' },
      { id: 'average', label: 'Médio(a)', value: 'average' },
      { id: 'chubby', label: 'Gordinho(a)', value: 'chubby' },
      { id: 'obese', label: 'Obeso(a)', value: 'obese' },
    ],
  },
  {
    id: 'target_body',
    question: 'Qual é o seu corpo ideal?',
    subtitle: 'Selecione o tipo de corpo que você quer alcançar',
    type: 'body-shape',
    answers: [
      { id: 'slim', label: 'Magro(a)', value: 'slim' },
      { id: 'average', label: 'Definido(a)', value: 'average' },
      { id: 'athletic', label: 'Atlético(a)', value: 'athletic' },
      { id: 'muscular', label: 'Musculoso(a)', value: 'muscular' },
    ],
  },
  {
    id: 'focus_area',
    question: 'Qual área você quer focar mais?',
    subtitle: 'Escolha a região do corpo que mais quer trabalhar',
    type: 'image-choice',
    answers: [
      { id: 'chest', label: 'Peito', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300&q=80' },
      { id: 'arms', label: 'Braços', image: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?w=300&q=80' },
      { id: 'abs', label: 'Abdômen', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&q=80' },
      { id: 'legs', label: 'Pernas', image: 'https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?w=300&q=80' },
      { id: 'back', label: 'Costas', image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=300&q=80' },
      { id: 'full_body', label: 'Corpo todo', image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=300&q=80' },
    ],
  },
  {
    id: 'pushups',
    question: 'Quantas flexões você consegue fazer de uma vez?',
    subtitle: 'Isso nos ajuda a calibrar a intensidade inicial',
    type: 'single',
    headerImage: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=800&q=80',
    answers: [
      { id: 'none', label: 'Iniciante (0–5)', value: 2 },
      { id: 'intermediate', label: 'Intermediário (6–15)', value: 10 },
      { id: 'advanced', label: 'Avançado (16–30)', value: 23 },
      { id: 'pro', label: 'Expert (31+)', value: 35 },
    ],
  },
  {
    id: 'running_feeling',
    question: 'Como você se sente depois de correr rápido?',
    subtitle: 'Selecione seu nível atual de condicionamento cardiovascular',
    type: 'single',
    headerImage: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=80',
    answers: [
      { id: 'slightly_tired', label: 'Um pouco cansado(a)' },
      { id: 'very_tired', label: 'Muito cansado(a)' },
    ],
  },
  {
    id: 'workout_level',
    question: 'Qual intensidade de treino você prefere?',
    subtitle: 'Adaptamos os exercícios à sua experiência',
    type: 'single',
    headerImage: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&q=80',
    answers: [
      { id: 'easy', label: 'Leve para começar' },
      { id: 'light', label: 'Moderado e constante' },
      { id: 'challenging', label: 'Gosto de desafios!' },
    ],
  },
  {
    id: 'motivates',
    question: 'O que mais te motiva?',
    subtitle: 'Entender sua motivação nos ajuda a te manter no caminho certo',
    type: 'single',
    headerImage: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&q=80',
    answers: [
      { id: 'appearance', label: 'Melhorar minha aparência' },
      { id: 'health', label: 'Mais saúde e energia' },
      { id: 'confidence', label: 'Aumentar minha autoestima' },
      { id: 'strength', label: 'Ficar mais forte' },
    ],
  },
  {
    id: 'main_goal',
    question: 'Qual é o seu foco principal?',
    subtitle: 'Seu objetivo primário nessa jornada',
    type: 'single',
    answers: [
      { id: 'lose_weight', label: 'Emagrecer' },
      { id: 'build_muscle', label: 'Ganhar massa muscular' },
      { id: 'get_toned', label: 'Definir o corpo' },
      { id: 'improve_endurance', label: 'Melhorar resistência' },
    ],
  },
  { id: 'current_weight', question: 'Qual é o seu peso atual?', subtitle: '', type: 'scroll-picker', min: 40, max: 200, unit: 'kg', step: 1 },
  { id: 'target_weight', question: 'Qual é o seu peso ideal?', subtitle: '', type: 'scroll-picker', min: 40, max: 200, unit: 'kg', step: 1 },
  { id: 'height', question: 'Qual é a sua altura?', subtitle: '', type: 'scroll-picker', min: 140, max: 220, unit: 'cm', step: 1 },
  { id: 'birth_year', question: 'Qual é o seu ano de nascimento?', subtitle: '', type: 'scroll-picker', min: 1950, max: 2008, unit: '', step: 1 },
];

export const testimonials = [
  {
    name: 'Carla',
    age: 28,
    result: 'Perdeu 12 kg em 3 meses',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
    text: 'Finalmente encontrei um programa que funciona para mim. O plano personalizado fez toda a diferença!',
  },
  {
    name: 'Rafael',
    age: 35,
    result: 'Ganhou 8 kg de músculo',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80',
    text: 'A variedade dos treinos me manteve motivado todo dia. Resultados incríveis!',
  },
  {
    name: 'Fernanda',
    age: 24,
    result: 'Corpo completamente transformado',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=400&q=80',
    text: 'Melhor investimento que já fiz. Minha autoestima está nas alturas!',
  },
];

export function calculateResult(answers: Record<string, string | number>): QuizResult {
  const goal = (answers['goal'] as string) || (answers['main_goal'] as string);
  const currentWeight = (answers['current_weight'] as number) || 75;
  const targetWeight = (answers['target_weight'] as number) || 70;
  const weightDiff = currentWeight - targetWeight;

  if (goal === 'lose_weight' || goal === 'get_toned' || weightDiff > 5) {
    return {
      id: 'fat_loss',
      title: 'Plano de Emagrecimento',
      description: 'Seu plano personalizado está pronto! Com base nas suas respostas, criamos um programa focado em queima de gordura, projetado especialmente para o seu tipo de corpo e objetivos.',
      bmr: `${Math.round(10 * currentWeight + 500)} kcal/dia`,
      recommendation: 'Seu plano combina treinos de alta queima calórica com musculação para preservar a massa muscular enquanto perde gordura.',
      plan: ['Semanas 1–2: Base cardiovascular + força inicial', 'Semanas 3–4: Treino intervalado de alta intensidade', 'Semanas 5–8: Circuito avançado de queima', 'Semanas 9–12: Fase de desempenho máximo'],
    };
  }

  if (goal === 'build_muscle' || goal === 'improve_endurance') {
    return {
      id: 'muscle_gain',
      title: 'Plano de Ganho Muscular',
      description: 'Seu plano de ganho muscular está pronto! Criamos um programa de sobrecarga progressiva para maximizar seu potencial de crescimento muscular.',
      bmr: `${Math.round(10 * currentWeight + 700)} kcal/dia`,
      recommendation: 'Seu plano enfatiza movimentos compostos e sobrecarga progressiva para construir massa muscular magra de forma eficaz.',
      plan: ['Semanas 1–2: Base de força', 'Semanas 3–4: Foco em hipertrofia', 'Semanas 5–8: Desenvolvimento de potência', 'Semanas 9–12: Pico de ganho de massa'],
    };
  }

  return {
    id: 'toning',
    title: 'Plano de Definição Corporal',
    description: 'Seu plano de definição está pronto! Desenvolvemos um programa equilibrado para te ajudar a conquistar um corpo magro e tonificado.',
    bmr: `${Math.round(10 * currentWeight + 600)} kcal/dia`,
    recommendation: 'Seu plano combina treino funcional com exercícios direcionados para tonificar e esculpir o corpo inteiro.',
    plan: ['Semanas 1–2: Ativação e mobilidade', 'Semanas 3–4: Circuitos de tonificação', 'Semanas 5–8: Foco em definição', 'Semanas 9–12: Fase de escultura final'],
  };
}
