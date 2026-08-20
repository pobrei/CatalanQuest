import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, Check, RotateCcw, AlertCircle } from 'lucide-react';
import { SentenceBuilderQuestion } from '../../types/curriculum';
import { soundService } from '../../services/soundService';
import { speechService } from '../../services/speechService';
import { TactileButton } from '../common/TactileButton';

interface SentenceBuilderProps {
  question: SentenceBuilderQuestion;
  onAnswer: (isCorrect: boolean, answerDetail: string) => void;
}

interface ChipItem {
  id: string;
  word: string;
}

export const SentenceBuilder: React.FC<SentenceBuilderProps> = ({ question, onAnswer }) => {
  const [availableChips, setAvailableChips] = useState<ChipItem[]>([]);
  const [selectedChips, setSelectedChips] = useState<ChipItem[]>([]);
  const [isEvaluated, setIsEvaluated] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);

  useEffect(() => {
    const initialChips = question.tokens.map((token, index) => ({
      id: `chip_${index}_${token}`,
      word: token,
    })).sort(() => Math.random() - 0.5);

    setAvailableChips(initialChips);
    setSelectedChips([]);
    setIsEvaluated(false);
    setIsCorrect(false);
  }, [question]);

  const handleSelectChip = (chip: ChipItem) => {
    if (isEvaluated) return;
    soundService.playClick();
    speechService.speak(chip.word);

    setAvailableChips((prev) => prev.filter((c) => c.id !== chip.id));
    setSelectedChips((prev) => [...prev, chip]);
  };

  const handleDeselectChip = (chip: ChipItem) => {
    if (isEvaluated) return;
    soundService.playClick();

    setSelectedChips((prev) => prev.filter((c) => c.id !== chip.id));
    setAvailableChips((prev) => [...prev, chip]);
  };

  const handleReset = () => {
    if (isEvaluated) return;
    soundService.playClick();
    const allChips = [...selectedChips, ...availableChips].sort(() => Math.random() - 0.5);
    setAvailableChips(allChips);
    setSelectedChips([]);
  };

  const handleVerify = () => {
    const constructedSentence = selectedChips.map((c) => c.word).join(' ').trim();
    const target = question.targetSentence.trim();

    const normalize = (str: string) =>
      str
        .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, '')
        .replace(/\s+/g, ' ')
        .toLowerCase()
        .trim();

    const isMatch =
      constructedSentence === target ||
      normalize(constructedSentence) === normalize(target) ||
      (question.validAlternatives &&
        question.validAlternatives.some((alt) => normalize(constructedSentence) === normalize(alt)));

    setIsEvaluated(true);
    setIsCorrect(!!isMatch);

    if (isMatch) {
      soundService.playSuccess();
      speechService.speak(question.targetSentence);
    } else {
      soundService.playError();
    }

    setTimeout(() => {
      onAnswer(!!isMatch, constructedSentence);
    }, 1500);
  };

  const playTargetAudio = () => {
    speechService.speak(question.targetSentence);
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
      {/* Question Prompt */}
      <div className="text-center mb-6 w-full">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-sky-950 border border-sky-500/40 text-sky-300 rounded-full">
            Construcció de Frases
          </span>
          <button
            onClick={playTargetAudio}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-sky-400 hover:text-sky-300 transition-colors"
            title="Escolta la pronunciació"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
        <h3 className="text-xl font-bold text-white mb-1">{question.prompt}</h3>
        <p className="text-sm text-slate-300 italic">"{question.englishTranslation}"</p>
      </div>

      {/* Assembly Area */}
      <div
        className={`w-full min-h-[100px] p-4 rounded-2xl border-2 mb-6 flex flex-wrap items-center gap-2 transition-all duration-200 ${
          isEvaluated
            ? isCorrect
              ? 'bg-emerald-950/40 border-emerald-500'
              : 'bg-rose-950/40 border-rose-500'
            : 'bg-slate-900/90 border-dashed border-slate-700'
        }`}
      >
        {selectedChips.length === 0 ? (
          <span className="text-sm text-slate-500 italic mx-auto">
            Clica sobre les paraules de sota per formar la frase...
          </span>
        ) : (
          <AnimatePresence>
            {selectedChips.map((chip) => (
              <motion.button
                key={chip.id}
                layout
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleDeselectChip(chip)}
                disabled={isEvaluated}
                className="px-4 py-2 bg-cerulean-600 border-b-4 border-cerulean-800 text-white font-bold text-sm rounded-xl shadow-md cursor-pointer hover:bg-cerulean-500 transition-all"
              >
                {chip.word}
              </motion.button>
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* Available Chips Pool */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-8 min-h-[90px] w-full">
        {availableChips.map((chip) => (
          <motion.button
            key={chip.id}
            layout
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelectChip(chip)}
            disabled={isEvaluated}
            className="px-4 py-2.5 bg-slate-800 border-b-4 border-slate-950 text-slate-200 font-bold text-sm rounded-xl shadow-tactile-slate hover:bg-slate-750 hover:border-slate-900 transition-all cursor-pointer"
          >
            {chip.word}
          </motion.button>
        ))}
      </div>

      {/* Evaluation Feedback */}
      {isEvaluated && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`w-full p-4 rounded-2xl mb-6 flex items-start gap-3 border ${
            isCorrect
              ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
              : 'bg-rose-950/80 border-rose-500/50 text-rose-300'
          }`}
        >
          {isCorrect ? (
            <Check className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-6 h-6 text-rose-400 flex-shrink-0 mt-0.5" />
          )}
          <div>
            <div className="font-bold text-base">
              {isCorrect ? 'Molt bé! Frase correcta.' : 'Revisa l\'ordre correcte:'}
            </div>
            {!isCorrect && (
              <div className="text-sm mt-1 text-slate-200 font-medium">
                Solució: <span className="font-bold text-amber-300">{question.targetSentence}</span>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-4 w-full justify-between">
        <TactileButton
          variant="slate"
          size="md"
          icon={<RotateCcw className="w-4 h-4" />}
          onClick={handleReset}
          disabled={selectedChips.length === 0 || isEvaluated}
        >
          Reiniciar
        </TactileButton>

        <TactileButton
          variant={selectedChips.length > 0 ? 'emerald' : 'slate'}
          size="lg"
          onClick={handleVerify}
          disabled={selectedChips.length === 0 || isEvaluated}
        >
          Comprovar
        </TactileButton>
      </div>
    </div>
  );
};
