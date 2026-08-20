import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, Snail, Check, AlertCircle, HelpCircle } from 'lucide-react';
import { AudioListeningQuestion } from '../../types/curriculum';
import { soundService } from '../../services/soundService';
import { speechService } from '../../services/speechService';
import { TactileButton } from '../common/TactileButton';

interface AudioListeningProps {
  question: AudioListeningQuestion;
  onAnswer: (isCorrect: boolean, answerDetail: string) => void;
}

export const AudioListening: React.FC<AudioListeningProps> = ({ question, onAnswer }) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showIPA, setShowIPA] = useState<boolean>(false);
  const [isEvaluated, setIsEvaluated] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);

  useEffect(() => {
    setSelectedIdx(null);
    setIsPlaying(false);
    setShowIPA(false);
    setIsEvaluated(false);
    setIsCorrect(false);

    const timer = setTimeout(() => {
      playAudio(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [question]);

  const playAudio = (slow: boolean = false) => {
    setIsPlaying(true);
    speechService.speak(question.audioText, {
      slow,
      onEnd: () => setIsPlaying(false),
      onError: () => setIsPlaying(false),
    });
  };

  const handleSelectOption = (idx: number) => {
    if (isEvaluated) return;
    soundService.playClick();
    setSelectedIdx(idx);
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
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-950/80 border border-sky-500/40 text-sky-300 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
          <Volume2 className="w-3.5 h-3.5" />
          Comprensió Oral i Àudio
        </div>
        <h3 className="text-xl font-bold text-white mb-1">{question.prompt}</h3>
      </div>

      {/* Big Audio Player Controls */}
      <div className="w-full bg-slate-850 border-2 border-slate-700 rounded-3xl p-8 mb-6 flex flex-col items-center justify-center shadow-2xl relative overflow-hidden">
        {isPlaying && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0.2 }}
            animate={{ scale: 1.2, opacity: 0.5 }}
            transition={{ repeat: Infinity, duration: 1, repeatType: 'reverse' }}
            className="absolute inset-0 bg-sky-500/10 rounded-3xl pointer-events-none"
          />
        )}

        <div className="flex items-center gap-4 z-10">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => playAudio(false)}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-xl ${
              isPlaying
                ? 'bg-sky-500 text-white animate-pulse'
                : 'bg-gradient-to-tr from-sky-600 to-cerulean-400 text-white shadow-tactile-cerulean'
            }`}
            title="Reprodueix l'àudio"
          >
            <Volume2 className="w-10 h-10" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => playAudio(true)}
            className="w-12 h-12 rounded-full bg-slate-800 border-2 border-slate-700 hover:border-slate-500 text-amber-300 flex items-center justify-center cursor-pointer shadow-md transition-all"
            title="Reprodueix a velocitat lenta (0.65x)"
          >
            <Snail className="w-6 h-6" />
          </motion.button>
        </div>

        {/* Phonetic IPA Help */}
        <div className="mt-4 z-10 flex flex-col items-center">
          <button
            onClick={() => setShowIPA(!showIPA)}
            className="text-xs text-slate-400 hover:text-sky-300 flex items-center gap-1 cursor-pointer transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            {showIPA ? 'Amagar transcripció fonètica' : 'Mostrar fonètica IPA'}
          </button>
          {showIPA && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm font-mono text-amber-300 mt-2 bg-slate-900 px-3 py-1 rounded-lg border border-slate-700"
            >
              {question.phoneticIPA}
            </motion.div>
          )}
        </div>
      </div>

      {/* Options List */}
      <div className="w-full flex flex-col gap-3 mb-6">
        {question.options.map((opt, idx) => {
          const isSelected = selectedIdx === idx;
          return (
            <motion.button
              key={idx}
              whileTap={{ scale: isEvaluated ? 1 : 0.98 }}
              onClick={() => handleSelectOption(idx)}
              disabled={isEvaluated}
              className={`p-4 rounded-2xl border-2 font-bold text-left transition-all flex items-center justify-between cursor-pointer ${
                isSelected
                  ? 'bg-cerulean-600 border-cerulean-700 text-white shadow-tactile-cerulean translate-y-[-2px]'
                  : 'bg-slate-800 border-slate-700 text-slate-200 hover:border-slate-500 hover:bg-slate-750'
              }`}
            >
              <span>{opt}</span>
              <span
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold ${
                  isSelected ? 'border-white bg-white text-cerulean-700' : 'border-slate-600 text-slate-500'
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
                {isCorrect ? 'Molt bé! Has entès l\'àudio perfectament.' : 'No és correcte.'}
              </div>
              <div className="text-sm mt-1 text-slate-200">
                Frase: <span className="font-bold text-amber-300">{question.audioText}</span>
              </div>
              <div className="text-xs text-slate-400 mt-1 italic">
                Traducció: {question.englishTranslation}
              </div>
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
