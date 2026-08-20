import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Check, X, BookOpen, Volume2 } from 'lucide-react';
import { ErrorCorrectorQuestion } from '../../types/curriculum';
import { soundService } from '../../services/soundService';
import { speechService } from '../../services/speechService';
import { TactileButton } from '../common/TactileButton';

interface ErrorCorrectorProps {
  question: ErrorCorrectorQuestion;
  onAnswer: (isCorrect: boolean, answerDetail: string) => void;
}

export const ErrorCorrector: React.FC<ErrorCorrectorProps> = ({ question, onAnswer }) => {
  const [selectedReplacement, setSelectedReplacement] = useState<string | null>(null);
  const [isEvaluated, setIsEvaluated] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);

  useEffect(() => {
    setSelectedReplacement(null);
    setIsEvaluated(false);
    setIsCorrect(false);
  }, [question]);

  const handleSelect = (replacement: string) => {
    if (isEvaluated) return;
    soundService.playClick();
    setSelectedReplacement(replacement);
  };

  const handleVerify = () => {
    if (!selectedReplacement || isEvaluated) return;

    const correct = selectedReplacement.trim() === question.correctReplacement.trim();
    setIsEvaluated(true);
    setIsCorrect(correct);

    if (correct) {
      soundService.playSuccess();
      const correctedSentence = question.sentence.replace(
        question.errorSegment,
        question.correctReplacement
      );
      speechService.speak(correctedSentence);
    } else {
      soundService.playError();
    }

    setTimeout(() => {
      onAnswer(correct, selectedReplacement);
    }, 1800);
  };

  const renderHighlightedSentence = () => {
    const parts = question.sentence.split(question.errorSegment);
    if (parts.length < 2) return <span>{question.sentence}</span>;

    return (
      <span>
        {parts[0]}
        <span className="inline-block px-3 py-1 mx-1.5 rounded-xl bg-rose-500/20 border-2 border-rose-500 text-rose-300 font-black underline decoration-wavy decoration-rose-400 shadow-sm">
          {selectedReplacement ? selectedReplacement : question.errorSegment}
        </span>
        {parts.slice(1).join(question.errorSegment)}
      </span>
    );
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center select-none">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-rose-950/40 border border-rose-500/30 text-rose-400 rounded-full text-[11px] font-black uppercase tracking-wider mb-2 font-mono">
          <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
          Corrector d'Errors ({question.cefrFocus})
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-white">{question.prompt}</h3>
      </div>

      {/* Sentence with highlighted trap */}
      <div className="w-full bg-slate-850/90 border-2 border-slate-800 rounded-3xl p-6 sm:p-8 mb-6 text-center shadow-xl backdrop-blur-md">
        <div className="text-lg sm:text-xl font-semibold text-slate-100 leading-relaxed">
          {renderHighlightedSentence()}
        </div>
        <button
          onClick={() => speechService.speak(question.sentence)}
          className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-xs font-bold text-sky-400 hover:text-sky-300 transition-colors cursor-pointer border border-slate-700"
        >
          <Volume2 className="w-4 h-4" />
          Escolta la frase
        </button>
      </div>

      {/* Options to fix the error */}
      <div className="w-full mb-6">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 text-center">
          Tria la correcció normativa:
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {question.options.map((opt) => {
            const isSelected = selectedReplacement === opt;
            return (
              <motion.button
                key={opt}
                whileHover={isEvaluated ? undefined : { y: -1 }}
                whileTap={isEvaluated ? undefined : { y: 2 }}
                onClick={() => handleSelect(opt)}
                disabled={isEvaluated}
                className={`p-4 rounded-2xl border-2 font-bold text-base text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-cerulean-600 border-cerulean-500 text-white shadow-tactile-cerulean'
                    : 'bg-slate-850 border-slate-750 text-slate-200 hover:border-slate-600 hover:bg-slate-800 shadow-sm'
                }`}
              >
                {opt}
              </motion.button>
            );
          })}
        </div>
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
                {isCorrect ? 'Molt bé! Error corregit.' : 'Correcció incorrecta.'}
              </div>
              <div className="text-sm mt-1 text-slate-200">
                Forma normativa: <span className="font-bold text-amber-300">{question.correctReplacement}</span>
              </div>
              <div className="text-xs text-slate-300 mt-2 p-2.5 bg-slate-900/60 rounded-xl border border-slate-700/50 flex items-start gap-2">
                <BookOpen className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>{question.ruleExplanation}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Confirm Button */}
      <TactileButton
        variant={selectedReplacement ? 'cerulean' : 'slate'}
        size="lg"
        fullWidth
        onClick={handleVerify}
        disabled={!selectedReplacement || isEvaluated}
      >
        Comprovar Correcció
      </TactileButton>
    </div>
  );
};
