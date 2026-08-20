import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, X, BookOpen } from 'lucide-react';
import { MultipleChoiceQuestion } from '../../types/curriculum';
import { soundService } from '../../services/soundService';
import { speechService } from '../../services/speechService';
import { TactileButton } from '../common/TactileButton';

interface MultipleChoiceProps {
  question: MultipleChoiceQuestion;
  onAnswer: (isCorrect: boolean, answerDetail: string) => void;
}

export const MultipleChoice: React.FC<MultipleChoiceProps> = ({ question, onAnswer }) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isEvaluated, setIsEvaluated] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);

  useEffect(() => {
    setSelectedIdx(null);
    setIsEvaluated(false);
    setIsCorrect(false);
  }, [question]);

  const handleSelect = (idx: number) => {
    if (isEvaluated) return;
    soundService.playClick();
    setSelectedIdx(idx);
    speechService.speak(question.options[idx]);
  };

  const handleVerify = () => {
    if (selectedIdx === null || isEvaluated) return;

    const correct = selectedIdx === question.correctIndex;
    setIsEvaluated(true);
    setIsCorrect(correct);

    if (correct) {
      soundService.playSuccess();
    } else {
      soundService.playError();
    }

    setTimeout(() => {
      onAnswer(correct, question.options[selectedIdx]);
    }, 1800);
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center select-none">
      {/* Prompt */}
      <div className="text-center mb-6 w-full">
        <h3 className="text-xl sm:text-2xl font-black text-white mb-2 leading-snug">
          {question.prompt}
        </h3>
        {question.linguisticContext && (
          <p className="text-sm text-slate-300 italic mb-2">{question.linguisticContext}</p>
        )}
      </div>

      {/* Options List */}
      <div className="w-full flex flex-col gap-3 mb-6">
        {question.options.map((option, idx) => {
          const isSelected = selectedIdx === idx;
          return (
            <motion.button
              key={idx}
              whileHover={isEvaluated ? undefined : { y: -1 }}
              whileTap={isEvaluated ? undefined : { y: 2 }}
              onClick={() => handleSelect(idx)}
              disabled={isEvaluated}
              className={`p-4 rounded-2xl border-2 font-bold text-left transition-all flex items-center justify-between cursor-pointer ${
                isSelected
                  ? 'bg-cerulean-600 border-cerulean-500 text-white shadow-tactile-cerulean'
                  : 'bg-slate-850 border-slate-750 text-slate-200 hover:border-slate-600 hover:bg-slate-800'
              }`}
            >
              <span className="text-base">{option}</span>
              <span
                className={`w-7 h-7 rounded-xl border-2 flex items-center justify-center text-xs font-black font-mono ${
                  isSelected
                    ? 'border-white bg-white text-cerulean-700 shadow-sm'
                    : 'border-slate-700 bg-slate-800 text-slate-400'
                }`}
              >
                {String.fromCharCode(65 + idx)}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Evaluation Feedback */}
      {isEvaluated && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`w-full p-4 rounded-2xl mb-6 border ${
            isCorrect
              ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
              : 'bg-rose-950/80 border-rose-500/50 text-rose-300'
          }`}
        >
          <div className="flex items-start gap-3">
            {isCorrect ? (
              <Check className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-0.5" />
            ) : (
              <X className="w-6 h-6 text-rose-400 flex-shrink-0 mt-0.5" />
            )}
            <div>
              <div className="font-bold text-base">
                {isCorrect ? 'Molt bé! Resposta correcta.' : 'Resposta incorrecta.'}
              </div>
              {question.explanation && (
                <div className="text-xs text-slate-300 mt-2 p-2.5 bg-slate-900/60 rounded-xl border border-slate-750 flex items-start gap-2">
                  <BookOpen className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>{question.explanation}</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Confirm Button */}
      <TactileButton
        variant={selectedIdx !== null ? 'cerulean' : 'slate'}
        size="lg"
        fullWidth
        onClick={handleVerify}
        disabled={selectedIdx === null || isEvaluated}
      >
        Comprovar Resposta
      </TactileButton>
    </div>
  );
};
