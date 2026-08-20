import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { X, Heart, CheckCircle2, AlertCircle, ArrowRight, Award } from 'lucide-react';
import { Lesson, Question } from '../types/curriculum';
import { UserProfile } from '../types/user';
import { db, deductHeart, recordMistake } from '../db/db';
import { soundService } from '../services/soundService';
import { ProgressBar } from './common/ProgressBar';
import { TactileButton } from './common/TactileButton';

// Game Engines
import { WordMatch } from './engines/WordMatch';
import { SentenceBuilder } from './engines/SentenceBuilder';
import { PronounCombinator } from './engines/PronounCombinator';
import { ErrorCorrector } from './engines/ErrorCorrector';
import { AudioListening } from './engines/AudioListening';
import { MultipleChoice } from './engines/MultipleChoice';

interface LessonModalProps {
  lesson: Lesson;
  unitTitle: string;
  profile: UserProfile;
  onClose: () => void;
  onLessonComplete: () => void;
  onOpenHeartsRefill: () => void;
}

const SUCCESS_PRAISES = [
  'Molt bé!',
  'Excel·lent!',
  'Genial!',
  'Fantàstic!',
  'Molt bona feina!',
  'Impecable!',
];

export const LessonModal: React.FC<LessonModalProps> = ({
  lesson,
  unitTitle,
  profile,
  onClose,
  onLessonComplete,
  onOpenHeartsRefill,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [validationState, setValidationState] = useState<{
    status: 'idle' | 'correct' | 'wrong';
    userAnswer?: string;
    correctSolution?: string;
    explanation?: string;
  }>({ status: 'idle' });
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [cardShake, setCardShake] = useState<boolean>(false);

  const questions: Question[] = lesson.questions || [];
  const currentQuestion = questions[currentIndex];
  const progressPercent = ((currentIndex + (validationState.status === 'correct' ? 1 : 0)) / questions.length) * 100;

  const handleAnswer = async (isCorrect: boolean, answerDetail: string) => {
    if (isCorrect) {
      soundService.playSuccess();
      setValidationState({
        status: 'correct',
        userAnswer: answerDetail,
      });
    } else {
      soundService.playError();
      setCardShake(true);
      setTimeout(() => setCardShake(false), 500);

      const hasHearts = await deductHeart();
      if (!hasHearts) {
        soundService.playHeartLost();
      }

      // Log mistake to "Llibreta d'Errors"
      await recordMistake(
        currentQuestion,
        lesson.levelId,
        lesson.unitId,
        unitTitle,
        lesson.title,
        answerDetail,
        currentQuestion.prompt,
        currentQuestion.promptExplanation || 'Revisa la teoria d\'aquesta unitat.'
      );

      setValidationState({
        status: 'wrong',
        userAnswer: answerDetail,
        correctSolution: getCorrectAnswerText(currentQuestion),
        explanation: currentQuestion.promptExplanation || currentQuestion.hint,
      });

      if (!hasHearts && profile.hearts <= 1) {
        setTimeout(() => {
          onOpenHeartsRefill();
        }, 1200);
      }
    }
  };

  const getCorrectAnswerText = (q: Question): string => {
    switch (q.type) {
      case 'multiple-choice':
        return q.options[q.correctIndex];
      case 'sentence-builder':
        return q.targetSentence;
      case 'pronoun-combinator':
        return q.fullSolution;
      case 'error-corrector':
        return q.correctReplacement;
      case 'audio-listening':
        return q.options[q.correctIndex];
      case 'word-match':
        return 'Totes les parelles correctes';
      default:
        return '';
    }
  };

  const handleContinue = async () => {
    setValidationState({ status: 'idle' });

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Completed lesson
      setIsCompleted(true);
      soundService.playLevelComplete();
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });

      // Save lesson completion in IndexedDB
      await db.lessonProgress.put({
        id: `${profile.id}_${lesson.id}`,
        lessonId: lesson.id,
        unitId: lesson.unitId,
        levelId: lesson.levelId,
        completed: true,
        score: 100,
        stars: 3,
        bestXpEarned: lesson.xpReward,
        attempts: 1,
        completedAt: Date.now(),
      });

      // Update XP and Gems
      await db.profile.update(profile.id, {
        totalXp: profile.totalXp + lesson.xpReward,
        gems: profile.gems + lesson.gemsReward,
      });

      onLessonComplete();
    }
  };

  const renderCurrentQuestion = () => {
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
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 backdrop-blur-2xl select-none">
      {/* Top Navigation Bar */}
      <div className="w-full max-w-4xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        <button
          onClick={onClose}
          className="p-2 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Tactile Progress Bar */}
        <div className="flex-1 max-w-md">
          <ProgressBar progress={progressPercent} height="md" color="cerulean" />
        </div>

        {/* Hearts Life Gauge */}
        <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-rose-950/30 border border-rose-500/30 font-mono font-bold text-xs text-rose-400">
          <Heart className="w-4 h-4 fill-rose-500 text-rose-500 animate-pulse" />
          <span className="font-black">{profile.hearts}</span>
        </div>
      </div>

      {/* Main Interactive Arena */}
      <div className="flex-1 overflow-y-auto flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-3xl">
          <AnimatePresence mode="wait">
            {!isCompleted ? (
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  x: cardShake ? [-8, 8, -6, 6, -2, 2, 0] : 0,
                }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="bg-slate-900/90 border-2 border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative"
              >
                {/* Lesson Context Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6 text-xs text-slate-400">
                  <span className="font-bold uppercase tracking-wider text-sky-400">
                    {lesson.levelId} · {lesson.title}
                  </span>
                  <span className="font-mono font-semibold">
                    Pregunta {currentIndex + 1} de {questions.length}
                  </span>
                </div>

                {/* Render Engine */}
                <div className="min-h-[320px] flex items-center justify-center">
                  {renderCurrentQuestion()}
                </div>
              </motion.div>
            ) : (
              /* Lesson Completion Screen */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-900 border-2 border-slate-800 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl max-w-md mx-auto"
              >
                <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-catalanGold-500 to-terracotta-500 flex items-center justify-center text-slate-950 shadow-tactile-gold animate-bounce">
                  <Award className="w-10 h-10" />
                </div>

                <div>
                  <h2 className="text-3xl font-black text-white">Lliçó Completada!</h2>
                  <p className="text-xs text-slate-400 mt-1">{lesson.title}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 py-2">
                  <div className="p-4 rounded-2xl bg-slate-850 border border-slate-800">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">XP Guanyats</span>
                    <span className="text-2xl font-mono font-black text-sky-400">+{lesson.xpReward}</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-850 border border-slate-800">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Gemmes</span>
                    <span className="text-2xl font-mono font-black text-amber-400">+{lesson.gemsReward}</span>
                  </div>
                </div>

                <TactileButton variant="gold" size="lg" fullWidth onClick={onClose}>
                  Continuar
                </TactileButton>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Slide-Up Bottom Validation Banner */}
      <AnimatePresence>
        {validationState.status !== 'idle' && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className={`w-full py-5 px-6 sm:px-12 border-t backdrop-blur-2xl z-40 ${
              validationState.status === 'correct'
                ? 'bg-jade-950/80 border-jade-500/40 text-jade-400'
                : 'bg-roseFeedback-950/80 border-roseFeedback-500/40 text-roseFeedback-400'
            }`}
          >
            <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                {validationState.status === 'correct' ? (
                  <CheckCircle2 className="w-7 h-7 text-emerald-400 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-7 h-7 text-rose-400 flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <h4 className="text-lg font-black text-white">
                    {validationState.status === 'correct'
                      ? SUCCESS_PRAISES[Math.floor(Math.random() * SUCCESS_PRAISES.length)]
                      : 'Resposta incorrecta'}
                  </h4>
                  {validationState.status === 'wrong' && validationState.correctSolution && (
                    <div className="text-xs mt-1 text-slate-200">
                      <span className="font-bold text-rose-300">Solució normativa:</span>{' '}
                      <span className="font-mono font-bold text-white bg-slate-900/60 px-2 py-0.5 rounded border border-slate-750">
                        {validationState.correctSolution}
                      </span>
                    </div>
                  )}
                  {validationState.explanation && (
                    <p className="text-xs text-slate-300 mt-1 italic">
                      {validationState.explanation}
                    </p>
                  )}
                </div>
              </div>

              <TactileButton
                variant={validationState.status === 'correct' ? 'emerald' : 'rose'}
                size="md"
                onClick={handleContinue}
                className="self-end sm:self-center"
              >
                <span>Continuar</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </TactileButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
