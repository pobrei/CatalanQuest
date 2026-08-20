import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, CheckCircle2, Sparkles } from 'lucide-react';
import { WordMatchQuestion } from '../../types/curriculum';
import { soundService } from '../../services/soundService';
import { speechService } from '../../services/speechService';

interface WordMatchProps {
  question: WordMatchQuestion;
  onAnswer: (isCorrect: boolean, answerDetail: string) => void;
}

interface MatchCard {
  id: string;
  pairId: string;
  text: string;
  lang: 'ca' | 'en';
  ipa?: string;
  matched: boolean;
}

export const WordMatch: React.FC<WordMatchProps> = ({ question, onAnswer }) => {
  const [catalanCards, setCatalanCards] = useState<MatchCard[]>([]);
  const [englishCards, setEnglishCards] = useState<MatchCard[]>([]);
  const [selectedCatalan, setSelectedCatalan] = useState<MatchCard | null>(null);
  const [selectedEnglish, setSelectedEnglish] = useState<MatchCard | null>(null);
  const [wrongMatchPair, setWrongMatchPair] = useState<string[]>([]);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [mistakesCount, setMistakesCount] = useState<number>(0);

  useEffect(() => {
    // Shuffle cards on initial load
    const ca: MatchCard[] = question.pairs.map((p): MatchCard => ({
      id: `ca_${p.id}`,
      pairId: p.id,
      text: p.catalan,
      lang: 'ca',
      ipa: p.ipa,
      matched: false,
    })).sort(() => Math.random() - 0.5);

    const en: MatchCard[] = question.pairs.map((p): MatchCard => ({
      id: `en_${p.id}`,
      pairId: p.id,
      text: p.english,
      lang: 'en',
      matched: false,
    })).sort(() => Math.random() - 0.5);

    setCatalanCards(ca);
    setEnglishCards(en);
    setSelectedCatalan(null);
    setSelectedEnglish(null);
    setWrongMatchPair([]);
    setIsCompleted(false);
    setMistakesCount(0);
  }, [question]);

  const handleCardClick = (card: MatchCard) => {
    if (card.matched) return;

    soundService.playClick();

    if (card.lang === 'ca') {
      speechService.speak(card.text);
      if (selectedCatalan?.id === card.id) {
        setSelectedCatalan(null);
        return;
      }
      setSelectedCatalan(card);
      if (selectedEnglish) {
        checkPair(card, selectedEnglish);
      }
    } else {
      if (selectedEnglish?.id === card.id) {
        setSelectedEnglish(null);
        return;
      }
      setSelectedEnglish(card);
      if (selectedCatalan) {
        checkPair(selectedCatalan, card);
      }
    }
  };

  const checkPair = (caCard: MatchCard, enCard: MatchCard) => {
    if (caCard.pairId === enCard.pairId) {
      soundService.playSuccess();

      const newCa = catalanCards.map((c) =>
        c.id === caCard.id ? { ...c, matched: true } : c
      );
      const newEn = englishCards.map((c) =>
        c.id === enCard.id ? { ...c, matched: true } : c
      );

      setCatalanCards(newCa);
      setEnglishCards(newEn);
      setSelectedCatalan(null);
      setSelectedEnglish(null);

      const allMatched = newCa.every((c) => c.matched);
      if (allMatched) {
        setIsCompleted(true);
        setTimeout(() => {
          onAnswer(mistakesCount === 0, `Emparellat correctament (${mistakesCount} errors)`);
        }, 1200);
      }
    } else {
      soundService.playError();
      setMistakesCount((prev) => prev + 1);
      setWrongMatchPair([caCard.id, enCard.id]);

      setTimeout(() => {
        setWrongMatchPair([]);
        setSelectedCatalan(null);
        setSelectedEnglish(null);
      }, 700);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-white mb-1 flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          {question.prompt}
        </h3>
        <p className="text-xs text-slate-400">
          Clica una paraula en català i la seva traducció per unir-les.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full">
        {/* Catalan Column */}
        <div className="flex flex-col gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400 text-center">
            Català
          </span>
          {catalanCards.map((card) => {
            const isSelected = selectedCatalan?.id === card.id;
            const isWrong = wrongMatchPair.includes(card.id);

            return (
              <motion.button
                key={card.id}
                whileTap={{ scale: card.matched ? 1 : 0.96 }}
                onClick={() => handleCardClick(card)}
                disabled={card.matched}
                className={`p-4 rounded-2xl border-2 text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                  card.matched
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300 opacity-60'
                    : isWrong
                    ? 'bg-rose-900/60 border-rose-500 text-white animate-shake'
                    : isSelected
                    ? 'bg-sky-900/70 border-sky-400 text-white shadow-lg shadow-sky-500/20 translate-y-[-2px]'
                    : 'bg-slate-800/90 border-slate-700 hover:border-slate-500 text-slate-100 hover:bg-slate-750'
                }`}
              >
                <div>
                  <div className="font-bold text-base">{card.text}</div>
                  {card.ipa && (
                    <div className="text-xs text-sky-300/80 font-mono mt-0.5">{card.ipa}</div>
                  )}
                </div>
                <div className="flex items-center gap-1.5 ml-2">
                  {card.matched ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-slate-400 hover:text-sky-300 flex-shrink-0" />
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* English Column */}
        <div className="flex flex-col gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 text-center">
            Traducció / Definició
          </span>
          {englishCards.map((card) => {
            const isSelected = selectedEnglish?.id === card.id;
            const isWrong = wrongMatchPair.includes(card.id);

            return (
              <motion.button
                key={card.id}
                whileTap={{ scale: card.matched ? 1 : 0.96 }}
                onClick={() => handleCardClick(card)}
                disabled={card.matched}
                className={`p-4 rounded-2xl border-2 text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                  card.matched
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300 opacity-60'
                    : isWrong
                    ? 'bg-rose-900/60 border-rose-500 text-white animate-shake'
                    : isSelected
                    ? 'bg-amber-900/70 border-amber-400 text-white shadow-lg shadow-amber-500/20 translate-y-[-2px]'
                    : 'bg-slate-800/90 border-slate-700 hover:border-slate-500 text-slate-100 hover:bg-slate-750'
                }`}
              >
                <div className="font-semibold text-sm leading-snug">{card.text}</div>
                {card.matched && <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 ml-2" />}
              </motion.button>
            );
          })}
        </div>
      </div>

      {isCompleted && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6 p-3 bg-emerald-950/80 border border-emerald-500/40 rounded-2xl text-emerald-300 text-center text-sm font-bold flex items-center gap-2"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          Molt bé! Totes les parelles completades!
        </motion.div>
      )}
    </div>
  );
};
