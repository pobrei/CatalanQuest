import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Infinity, Flame, Sparkles, Award, Zap, RefreshCw, Volume2, BookOpen, Layers } from 'lucide-react';
import { Question, CEFRLevel } from '../types/curriculum';
import { UserProfile } from '../types/user';
import { db, recordMistake } from '../db/db';
import { soundService } from '../services/soundService';
import { EndlessWorkoutService, WorkoutCategory } from '../services/generators/EndlessWorkoutService';

// Game Engines
import { WordMatch } from './engines/WordMatch';
import { SentenceBuilder } from './engines/SentenceBuilder';
import { PronounCombinator } from './engines/PronounCombinator';
import { ErrorCorrector } from './engines/ErrorCorrector';
import { AudioListening } from './engines/AudioListening';
import { MultipleChoice } from './engines/MultipleChoice';

interface EndlessWorkoutViewProps {
  profile: UserProfile;
  onRefreshProfile?: () => void;
}

export const EndlessWorkoutView: React.FC<EndlessWorkoutViewProps> = ({ profile }) => {
  const [selectedCategory, setSelectedCategory] = useState<WorkoutCategory>('all');
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel | 'all'>('all');
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [sessionStreak, setSessionStreak] = useState<number>(0);
  const [sessionXp, setSessionXp] = useState<number>(0);
  const [questionsAnswered, setQuestionsAnswered] = useState<number>(0);
  const [isLoadingNext, setIsLoadingNext] = useState<boolean>(false);

  // Categories config
  const categories: { id: WorkoutCategory; label: string; icon: React.ReactNode }[] = [
    { id: 'all', label: 'Tots (Mixte)', icon: <Infinity className="w-4 h-4" /> },
    { id: 'conjugation', label: 'Conjugació', icon: <Zap className="w-4 h-4" /> },
    { id: 'pronoms' as WorkoutCategory, label: 'Pronoms Febles', icon: <Layers className="w-4 h-4" /> },
    { id: 'orthography', label: 'Ortografia & Accents', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'idioms', label: 'Frases Fetes', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'vocab', label: 'Vocabulari & Àudio', icon: <Volume2 className="w-4 h-4" /> },
  ];

  const levels: (CEFRLevel | 'all')[] = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  // Load first question on mount or filter change
  useEffect(() => {
    loadNextQuestion();
  }, [selectedCategory, selectedLevel]);

  const loadNextQuestion = () => {
    setIsLoadingNext(true);
    const cat = selectedCategory === ('pronoms' as WorkoutCategory) ? 'pronouns' : selectedCategory;
    const q = EndlessWorkoutService.generateNextQuestion(cat, selectedLevel);
    setCurrentQuestion(q);
    setIsLoadingNext(false);
  };

  const handleAnswer = async (isCorrect: boolean, answerDetail: string) => {
    if (!currentQuestion) return;

    setQuestionsAnswered((prev) => prev + 1);

    if (isCorrect) {
      const newStreak = sessionStreak + 1;
      setSessionStreak(newStreak);
      const earnedXp = 10 + Math.min(newStreak * 2, 20);
      setSessionXp((prev) => prev + earnedXp);

      // Save XP to IndexedDB
      await db.profile.update(profile.id, {
        totalXp: profile.totalXp + earnedXp,
      });

      // Confetti on milestone streaks
      if (newStreak > 0 && newStreak % 5 === 0) {
        soundService.playLevelComplete();
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
        });
      }
    } else {
      setSessionStreak(0);

      // Log mistake to "Llibreta d'Errors"
      await recordMistake(
        currentQuestion,
        selectedLevel === 'all' ? 'B1' : selectedLevel,
        'endless_mode',
        'Entrenament Infinit',
        `Categoria: ${selectedCategory}`,
        answerDetail,
        currentQuestion.prompt,
        currentQuestion.promptExplanation || 'Revisa la regla gramatical.'
      );
    }

    // Auto-advance after brief delay
    setTimeout(() => {
      loadNextQuestion();
    }, 1600);
  };

  const renderQuestionEngine = () => {
    if (!currentQuestion) return null;

    switch (currentQuestion.type) {
      case 'word-match':
        return <WordMatch question={currentQuestion} onAnswer={handleAnswer} />;
      case 'sentence-builder':
        return <SentenceBuilder question={currentQuestion} onAnswer={handleAnswer} />;
      case 'pronoun-combinator':
        return <PronounCombinator question={currentQuestion} onAnswer={handleAnswer} />;
      case 'error-corrector':
        return <ErrorCorrector question={currentQuestion} onAnswer={handleAnswer} />;
      case 'audio-listening':
        return <AudioListening question={currentQuestion} onAnswer={handleAnswer} />;
      case 'multiple-choice':
        return <MultipleChoice question={currentQuestion} onAnswer={handleAnswer} />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-8 space-y-6 pb-24 select-none">
      {/* Header Banner */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-amber-950/40 via-slate-900 to-terracotta-950/40 border border-amber-500/30 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
              <Infinity className="w-3.5 h-3.5 text-amber-400" />
              Generador Algorítmic Infinit
            </span>
            <span className="text-xs text-slate-400 font-semibold">100% Local & Sense Límits</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Entrenament Infinit del Català
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
            Exercicis il·limitats generats a l'instant a partir de regles gramaticals, combinatòria de pronoms, ortografia i milers de paraules i frases fetes.
          </p>
        </div>

        {/* Live Session Counter */}
        <div className="flex items-center gap-3">
          <div className="p-3.5 rounded-2xl bg-slate-800 border border-slate-700 text-center min-w-[80px]">
            <div className="flex items-center justify-center gap-1 text-orange-400 font-bold text-xs uppercase mb-0.5">
              <Flame className="w-3.5 h-3.5 fill-orange-400 animate-pulse" /> Ratxa
            </div>
            <div className="font-mono font-black text-xl text-white">{sessionStreak}x</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-800 border border-slate-700 text-center min-w-[80px]">
            <div className="flex items-center justify-center gap-1 text-sky-400 font-bold text-xs uppercase mb-0.5">
              <Award className="w-3.5 h-3.5" /> XP
            </div>
            <div className="font-mono font-black text-xl text-sky-300">+{sessionXp}</div>
          </div>
        </div>
      </div>

      {/* Category & Level Filter Controls */}
      <div className="bg-slate-850 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-md space-y-4">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 shadow-tactile-gold font-extrabold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-750 hover:text-white border border-slate-700'
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Level Pills */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-800">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Nivell MECR:
          </span>
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {levels.map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  selectedLevel === lvl
                    ? 'bg-sky-500 text-slate-950 font-black'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {lvl.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Dynamic Exercise Arena */}
      <div className="bg-slate-900/90 border-2 border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800 text-xs text-slate-400">
          <span className="font-semibold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Pregunta #{questionsAnswered + 1}
          </span>
          <button
            onClick={loadNextQuestion}
            className="flex items-center gap-1 text-slate-400 hover:text-sky-300 transition-colors cursor-pointer"
            title="Saltar a una altra pregunta"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Nova Pregunta
          </button>
        </div>

        <div className="min-h-[350px] flex items-center justify-center">
          {isLoadingNext ? (
            <div className="text-slate-400 font-bold animate-pulse text-sm">
              Generant nou exercici...
            </div>
          ) : (
            renderQuestionEngine()
          )}
        </div>
      </div>
    </div>
  );
};
