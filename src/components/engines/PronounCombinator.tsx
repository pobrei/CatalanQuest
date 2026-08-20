import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check, AlertCircle, BookOpen, Volume2 } from 'lucide-react';
import { PronounCombinatorQuestion } from '../../types/curriculum';
import { soundService } from '../../services/soundService';
import { speechService } from '../../services/speechService';
import { TactileButton } from '../common/TactileButton';

interface PronounCombinatorProps {
  question: PronounCombinatorQuestion;
  onAnswer: (isCorrect: boolean, answerDetail: string) => void;
}

export const PronounCombinator: React.FC<PronounCombinatorProps> = ({ question, onAnswer }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isEvaluated, setIsEvaluated] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);

  useEffect(() => {
    setSelectedOption(null);
    setIsEvaluated(false);
    setIsCorrect(false);
  }, [question]);

  const handleSelectOption = (opt: string) => {
    if (isEvaluated) return;
    soundService.playClick();
    setSelectedOption(opt);
  };

  const handleVerify = () => {
    if (!selectedOption || isEvaluated) return;

    const correct = selectedOption.trim() === question.correctCombination.trim();
    setIsEvaluated(true);
    setIsCorrect(correct);

    if (correct) {
      soundService.playSuccess();
      speechService.speak(question.fullSolution);
    } else {
      soundService.playError();
    }

    setTimeout(() => {
      onAnswer(correct, selectedOption);
    }, 1800);
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-950/80 border border-amber-500/40 text-amber-300 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          Combinador de Pronoms Febles
        </div>
        <h3 className="text-xl font-bold text-white mb-1">{question.prompt}</h3>
      </div>

      {/* Breakdown Card */}
      <div className="w-full bg-slate-850 border-2 border-slate-700 rounded-2xl p-5 mb-6 shadow-xl">
        <div className="text-center mb-4">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Frase Original
          </span>
          <div className="text-lg font-bold text-sky-200 mt-1 flex items-center justify-center gap-2">
            <span>{question.contextSentence}</span>
            <button
              onClick={() => speechService.speak(question.contextSentence)}
              className="p-1 rounded-full text-slate-400 hover:text-sky-300 transition-colors"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-700/80 text-xs">
          {question.indirectObject && (
            <div className="p-2.5 rounded-xl bg-sky-950/60 border border-sky-500/30 text-sky-200 text-center">
              <span className="text-[10px] uppercase font-bold text-sky-400 block mb-0.5">
                Complement Indirecte (CI)
              </span>
              <span className="font-semibold">{question.indirectObject}</span>
            </div>
          )}
          {question.directObject && (
            <div className="p-2.5 rounded-xl bg-amber-950/60 border border-amber-500/30 text-amber-200 text-center">
              <span className="text-[10px] uppercase font-bold text-amber-400 block mb-0.5">
                Complement Directe (CD)
              </span>
              <span className="font-semibold">{question.directObject}</span>
            </div>
          )}
        </div>
      </div>

      {/* Target Transformation Preview */}
      <div className="w-full bg-slate-900/90 border-2 border-dashed border-slate-600 rounded-2xl p-4 mb-6 text-center flex items-center justify-center gap-3">
        <span className="text-slate-400 text-sm font-semibold">Transformació:</span>
        <div className="flex items-center gap-2 text-base font-bold">
          {question.verbPosition === 'before' ? (
            <>
              <div
                className={`px-4 py-2 rounded-xl border-2 font-mono transition-all ${
                  selectedOption
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-slate-800 border-slate-600 text-slate-500'
                }`}
              >
                {selectedOption ? selectedOption : '[ Pronom ]'}
              </div>
              <span className="text-white">{question.verb}</span>
            </>
          ) : (
            <>
              <span className="text-white">{question.verb}</span>
              <span className="text-slate-500 font-mono">-</span>
              <div
                className={`px-4 py-2 rounded-xl border-2 font-mono transition-all ${
                  selectedOption
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-slate-800 border-slate-600 text-slate-500'
                }`}
              >
                {selectedOption ? selectedOption : '[ Pronom ]'}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Pronoun Options Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full mb-6">
        {question.options.map((opt) => {
          const isSelected = selectedOption === opt;
          return (
            <motion.button
              key={opt}
              whileTap={{ scale: isEvaluated ? 1 : 0.95 }}
              onClick={() => handleSelectOption(opt)}
              disabled={isEvaluated}
              className={`p-4 rounded-2xl border-2 font-mono text-base font-bold text-center transition-all cursor-pointer ${
                isSelected
                  ? 'bg-amber-500 border-amber-600 text-slate-950 shadow-tactile-gold translate-y-[-2px]'
                  : 'bg-slate-800 border-slate-700 text-slate-200 hover:border-slate-500 hover:bg-slate-750'
              }`}
            >
              {opt}
            </motion.button>
          );
        })}
      </div>

      {/* Feedback & Linguistic Rule */}
      {isEvaluated && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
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
              <AlertCircle className="w-6 h-6 text-rose-400 flex-shrink-0 mt-0.5" />
            )}
            <div>
              <div className="font-bold text-base">
                {isCorrect ? 'Correcte!' : 'Combinació incorrecta'}
              </div>
              <div className="text-sm mt-1 text-slate-200">
                Frase final: <span className="font-bold text-amber-300">{question.fullSolution}</span>
              </div>
              <div className="text-xs text-slate-300 mt-2 p-2 bg-slate-900/60 rounded-xl border border-slate-700/50 flex items-start gap-2">
                <BookOpen className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>{question.linguisticRule}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Confirm Button */}
      <TactileButton
        variant={selectedOption ? 'gold' : 'slate'}
        size="lg"
        fullWidth
        onClick={handleVerify}
        disabled={!selectedOption || isEvaluated}
      >
        Comprovar Combinació
      </TactileButton>
    </div>
  );
};
