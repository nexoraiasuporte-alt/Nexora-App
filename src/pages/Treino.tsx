import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Dumbbell,
  Play,
  Check,
  Clock,
  Zap,
  Star,
  ChevronLeft,
  Timer,
  RotateCcw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { todayWorkout } from '@/lib/nexora-data';
import { toast } from 'sonner';

export default function Treino() {
  const navigate = useNavigate();
  const [exercises, setExercises] = useState(todayWorkout.exercises);
  const [activeExercise, setActiveExercise] = useState<number | null>(null);
  const [workoutStarted, setWorkoutStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [activeDay, setActiveDay] = useState<number>(0);

  const completedCount = exercises.filter((e) => e.done).length;
  const progress = (completedCount / exercises.length) * 100;

  const toggleExercise = (index: number) => {
    setExercises((prev) =>
      prev.map((ex, i) => (i === index ? { ...ex, done: !ex.done } : ex))
    );
  };

  const handleComplete = () => {
    setCompleted(true);
    toast.success('Treino concluído! +35 XP +23 pontos', {
      description: 'Continue assim e alcance o próximo nível!',
    });
  };

  const weekDays = [
    { day: 'Seg', label: 'Peito', done: true },
    { day: 'Ter', label: 'Costas', done: true },
    { day: 'Qua', label: 'Pernas', done: false },
    { day: 'Qui', label: 'Ombro', done: false },
    { day: 'Sex', label: 'Bíceps', done: false },
    { day: 'Sáb', label: 'Full', done: false },
    { day: 'Dom', label: 'Rest', done: false },
  ];

  if (completed) {
    return (
      <MobileLayout>
        <div className="flex flex-col items-center justify-center h-full px-6 text-center">
          <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center mb-6">
            <Check size={48} className="text-primary-foreground" />
          </div>
          <h2 className="text-3xl font-black text-foreground mb-2">Treino Completo!</h2>
          <p className="text-muted-foreground mb-8">Você destruiu o treino de hoje 💪</p>

          <div className="flex gap-4 mb-8">
            <div className="bg-card rounded-2xl p-4 flex-1 border border-border text-center">
              <Zap size={20} className="text-primary mx-auto mb-1" />
              <p className="text-primary font-black text-xl">+35</p>
              <p className="text-muted-foreground text-xs">XP Ganho</p>
            </div>
            <div className="bg-card rounded-2xl p-4 flex-1 border border-border text-center">
              <Star size={20} className="text-chart-4 mx-auto mb-1" />
              <p className="text-chart-4 font-black text-xl">+23</p>
              <p className="text-muted-foreground text-xs">Pontos</p>
            </div>
            <div className="bg-card rounded-2xl p-4 flex-1 border border-border text-center">
              <Clock size={20} className="text-chart-2 mx-auto mb-1" />
              <p className="text-chart-2 font-black text-xl">52</p>
              <p className="text-muted-foreground text-xs">Minutos</p>
            </div>
          </div>

          <Button
            className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-bold text-base"
            onClick={() => navigate('/dashboard')}
          >
            Voltar ao Início
          </Button>
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout>
      {/* Header */}
      <div className="px-5 pt-4 pb-2">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center"
          >
            <ChevronLeft size={20} className="text-foreground" />
          </button>
          <div>
            <h1 className="text-lg font-black text-foreground">Meus Treinos</h1>
            <p className="text-xs text-muted-foreground">Semana atual</p>
          </div>
        </div>

        {/* Week days */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {weekDays.map((d, i) => (
            <button
              key={i}
              onClick={() => setActiveDay(i)}
              style={{
                outline: activeDay === i ? '2px solid var(--primary)' : 'none',
                outlineOffset: '0px',
              }}
              className={`flex-shrink-0 flex flex-col items-center rounded-xl p-2 min-w-[46px] transition-all ${
                activeDay === i ? 'bg-primary' : d.done ? 'bg-primary/30' : 'bg-secondary'
              }`}
            >
              <span className={`text-xs font-bold ${activeDay === i ? 'text-primary-foreground' : 'text-muted-foreground'}`}>
                {d.day}
              </span>
              <span className={`text-xs font-semibold mt-0.5 ${activeDay === i ? 'text-primary-foreground' : 'text-foreground'}`}>
                {d.label}
              </span>
              {d.done && activeDay !== i && (
                <Check size={10} className="text-primary mt-0.5" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Today's workout card */}
      <div className="mx-5 mt-3 bg-primary rounded-3xl p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-primary-foreground opacity-80 text-xs font-semibold uppercase tracking-wider">Hoje</p>
            <h2 className="text-primary-foreground font-black text-xl">{todayWorkout.name}</h2>
          </div>
          <div className="flex gap-3">
            <div className="flex items-center gap-1">
              <Clock size={14} className="text-primary-foreground opacity-80" />
              <span className="text-primary-foreground text-xs font-bold opacity-80">{todayWorkout.duration}min</span>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-primary-foreground text-xs font-medium opacity-80">Progresso</span>
            <span className="text-primary-foreground text-xs font-bold">{completedCount}/{exercises.length}</span>
          </div>
          <div className="h-2 bg-primary-foreground bg-opacity-20 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-foreground rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {!workoutStarted ? (
          <Button
            className="w-full h-12 bg-primary-foreground text-primary rounded-2xl font-bold text-base"
            onClick={() => setWorkoutStarted(true)}
          >
            <Play size={18} className="mr-2" fill="currentColor" /> Iniciar Treino
          </Button>
        ) : (
          <div className="flex gap-2">
            <div
              className="flex-1 h-12 rounded-2xl flex items-center justify-center gap-2 border-2 border-primary-foreground bg-primary-foreground/20"
            >
              <Timer size={16} className="text-primary-foreground" />
              <span className="text-primary-foreground font-bold text-sm">Em andamento</span>
            </div>
          </div>
        )}
      </div>

      {/* Exercise list */}
      <div className="px-5 mt-4 mb-6">
        <h3 className="text-sm font-black text-foreground mb-3">Exercícios</h3>
        <div className="space-y-2.5">
          {exercises.map((exercise, index) => (
            <button
              key={index}
              style={{
                outline: activeExercise === index && !exercise.done ? '2px solid var(--primary)' : 'none',
                outlineOffset: '0px',
              }}
              className={`w-full text-left rounded-2xl p-4 border transition-all ${
                exercise.done
                  ? 'bg-primary/15 border-primary/30'
                  : 'bg-card border-border'
              }`}
              onClick={() => {
                setActiveExercise(activeExercise === index ? null : index);
                if (workoutStarted) toggleExercise(index);
              }}
            >
              <div className="flex items-center gap-3">
                {/* Check circle */}
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                    exercise.done ? 'bg-primary' : 'bg-secondary border border-border'
                  }`}
                >
                  {exercise.done ? (
                    <Check size={16} className="text-primary-foreground" />
                  ) : (
                    <Dumbbell size={16} className="text-muted-foreground" />
                  )}
                </div>

                {/* Exercise info */}
                <div className="flex-1">
                  <p className={`font-bold text-sm ${exercise.done ? 'text-primary' : 'text-foreground'}`}>
                    {exercise.name}
                  </p>
                  <p className="text-muted-foreground text-xs font-medium">{exercise.muscle}</p>
                </div>

                {/* Sets/reps */}
                <div className="text-right">
                  <p className="text-foreground font-black text-sm">{exercise.sets}x{exercise.reps}</p>
                  <p className="text-muted-foreground text-xs flex items-center gap-1 justify-end">
                    <RotateCcw size={10} /> {exercise.rest}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {workoutStarted && completedCount >= 4 && (
          <Button
            className="w-full h-14 mt-4 rounded-2xl bg-primary text-primary-foreground font-bold text-base"
            onClick={handleComplete}
          >
            <Check size={20} className="mr-2" /> Concluir Treino
          </Button>
        )}
      </div>
    </MobileLayout>
  );
}
