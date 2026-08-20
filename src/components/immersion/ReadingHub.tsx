import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Volume2, Sparkles, Clock, ChevronRight, X, Award, HelpCircle } from 'lucide-react';
import { CEFRLevel } from '../../types/curriculum';
import { ReadingText, WordAnnotation } from '../../types/immersion';
import { READING_TEXTS } from '../../data/immersion/readingTexts';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';
import { TactileButton } from '../common/TactileButton';

export const ReadingHub: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel | 'ALL'>('ALL');
  const [activeText, setActiveText] = useState<ReadingText | null>(null);
  const [selectedWordInfo, setSelectedWordInfo] = useState<WordAnnotation | null>(null);

  // Comprehension Quiz state
  const [isQuizMode, setIsQuizMode] = useState<boolean>(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState<boolean>(false);

  const filteredTexts = READING_TEXTS.filter(
    (t) => selectedLevel === 'ALL' || t.cefrLevel === selectedLevel
  );

  const handleWordClick = (rawWord: string) => {
    soundService.playClick();
    const cleanWord = rawWord.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()"'«»]/g, '').trim();
    
    // Check if we have an explicit note
    if (activeText?.vocabularyNotes[cleanWord]) {
      setSelectedWordInfo(activeText.vocabularyNotes[cleanWord]);
      speechService.speak(cleanWord);
      return;
    }

    // Generic lookup fallback
    setSelectedWordInfo({
      word: rawWord,
      lemma: cleanWord,
      pos: 'Morfologia del context',
      translation: 'Clica per escoltar la pronunciació en català estàndard.',
    });
    speechService.speak(cleanWord);
  };

  const handlePlayParagraphAudio = (paragraph: string) => {
    speechService.speak(paragraph);
  };

  const handleSelectQuizOption = (qIdx: number, optIdx: number) => {
    if (isQuizSubmitted) return;
    soundService.playClick();
    setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const calculateScore = () => {
    if (!activeText) return 0;
    let correctCount = 0;
    activeText.comprehensionQuestions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctIndex) {
        correctCount++;
      }
    });
    return correctCount;
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-8 space-y-8 pb-24 select-none">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-sky-500/20 text-sky-400 border border-sky-500/30 mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            Immersió Lingüística & Literatura
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Biblioteca de Lectura Graduada
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Llegiu textos autèntics des d'anuncis quotidians i receptes (A1-A2) fins a obres cabdals de Mercè Rodoreda, Josep Pla i documents oficials (C1-C2) amb traducció interactiva paraula per paraula i àudio narrat.
          </p>
        </div>

        {/* Level Filter Pills */}
        <div className="flex flex-wrap gap-1.5 bg-slate-950/80 p-1.5 rounded-2xl border border-slate-800">
          {(['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => {
                soundService.playClick();
                setSelectedLevel(lvl);
              }}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                selectedLevel === lvl
                  ? 'bg-cerulean-600 text-white shadow-tactile-cerulean'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {lvl === 'ALL' ? 'Tots' : lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid of Texts or Active Reader */}
      {!activeText ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTexts.map((text) => (
            <motion.div
              key={text.id}
              whileHover={{ y: -3 }}
              className="p-6 rounded-3xl bg-slate-850 border border-slate-750 hover:border-sky-500 transition-all flex flex-col justify-between shadow-lg space-y-4 cursor-pointer"
              onClick={() => {
                soundService.playClick();
                setActiveText(text);
                setIsQuizMode(false);
                setQuizAnswers({});
                setIsQuizSubmitted(false);
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase font-mono bg-sky-950 text-sky-400 border border-sky-500/30">
                    Nivell {text.cefrLevel}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-slate-400 font-semibold">
                    <Clock className="w-3.5 h-3.5" />
                    {text.estimatedReadTimeMinutes} min
                  </span>
                </div>

                <h3 className="font-black text-white text-lg leading-snug">{text.title}</h3>
                {text.subtitle && (
                  <p className="text-xs text-slate-400 italic mt-0.5">{text.subtitle}</p>
                )}
                <p className="text-xs text-slate-300 mt-2 line-clamp-3 leading-relaxed">
                  {text.summary}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs">
                <span className="text-slate-400 font-medium">{text.author}</span>
                <span className="text-sky-400 font-bold flex items-center gap-1 hover:translate-x-0.5 transition-transform">
                  Llegir text <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        /* Active Reading Interface */
        <div className="space-y-6">
          {/* Reader Top Controls */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <button
              onClick={() => setActiveText(null)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 font-bold text-xs cursor-pointer border border-slate-700"
            >
              ← Tornar a la Biblioteca
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  soundService.playClick();
                  setIsQuizMode(!isQuizMode);
                }}
                className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                  isQuizMode
                    ? 'bg-amber-500 text-slate-950 font-black shadow-tactile-gold'
                    : 'bg-slate-800 text-amber-300 border border-amber-500/40 hover:bg-slate-750'
                }`}
              >
                <Award className="w-4 h-4" />
                {isQuizMode ? 'Veure Text de Lectura' : 'Comprovar Comprensió'}
              </button>
            </div>
          </div>

          {!isQuizMode ? (
            /* Reading Mode with Word Clicker */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Text Body */}
              <div className="lg:col-span-2 p-8 rounded-3xl bg-slate-850 border border-slate-750 shadow-2xl space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase font-mono bg-sky-950 text-sky-400 border border-sky-500/30">
                      {activeText.cefrLevel}
                    </span>
                    <span className="text-xs text-slate-400">{activeText.author}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white">{activeText.title}</h2>
                  {activeText.subtitle && (
                    <p className="text-xs text-slate-400 italic mt-1">{activeText.subtitle}</p>
                  )}
                </div>

                <div className="space-y-4 pt-2">
                  {activeText.paragraphs.map((para, pIdx) => (
                    <div
                      key={pIdx}
                      className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors group relative"
                    >
                      <button
                        onClick={() => handlePlayParagraphAudio(para)}
                        className="absolute right-4 top-4 p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-400 opacity-60 group-hover:opacity-100 transition-all cursor-pointer"
                        title="Escoltar aquest paràgraf"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>

                      <p className="text-base text-slate-100 leading-relaxed pr-10">
                        {para.split(' ').map((word, wIdx) => (
                          <span
                            key={wIdx}
                            onClick={() => handleWordClick(word)}
                            className="inline-block hover:text-sky-300 hover:bg-sky-500/10 rounded px-0.5 cursor-pointer transition-colors"
                          >
                            {word}{' '}
                          </span>
                        ))}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sidebar Word Inspector Tooltip */}
              <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 shadow-xl h-fit space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h4 className="font-black text-white text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    Inspector de Vocabulari
                  </h4>
                  {selectedWordInfo && (
                    <button
                      onClick={() => setSelectedWordInfo(null)}
                      className="text-slate-400 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {selectedWordInfo ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h5 className="font-black text-lg text-sky-300">{selectedWordInfo.word}</h5>
                      <button
                        onClick={() => speechService.speak(selectedWordInfo.word)}
                        className="p-1.5 rounded-xl bg-slate-800 text-sky-400 hover:bg-slate-700 cursor-pointer"
                        title="Pronunciar"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-1 text-xs">
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">Lema & Categoria</span>
                      <div className="font-mono text-amber-300 font-bold">{selectedWordInfo.lemma} ({selectedWordInfo.pos})</div>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-1 text-xs">
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">Traducció / Significat</span>
                      <div className="text-slate-200 font-semibold">{selectedWordInfo.translation}</div>
                    </div>

                    {selectedWordInfo.notes && (
                      <p className="text-[11px] text-slate-400 italic bg-slate-900/40 p-2.5 rounded-xl border border-slate-800">
                        {selectedWordInfo.notes}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8 text-xs text-slate-400 space-y-2">
                    <p>Clica qualsevol paraula del text per inspeccionar la seva definició, categoria morfològica i àudio.</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Comprehension Quiz Mode */
            <div className="max-w-3xl mx-auto p-8 rounded-3xl bg-slate-850 border border-slate-750 shadow-2xl space-y-6">
              <div className="text-center pb-4 border-b border-slate-800">
                <span className="text-[10px] font-bold uppercase text-amber-400 tracking-wider">Avaluació de Comprensió</span>
                <h3 className="text-2xl font-black text-white mt-1">{activeText.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">Respon a les preguntes següents per verificar la teva comprensió lectora.</p>
              </div>

              <div className="space-y-6">
                {activeText.comprehensionQuestions.map((cq, qIdx) => (
                  <div key={cq.id} className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                    <h4 className="font-bold text-white text-sm flex items-start gap-2">
                      <span className="font-mono text-sky-400">{qIdx + 1}.</span>
                      <span>{cq.question}</span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {cq.options.map((opt, optIdx) => {
                        const isSelected = quizAnswers[qIdx] === optIdx;
                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleSelectQuizOption(qIdx, optIdx)}
                            disabled={isQuizSubmitted}
                            className={`p-3.5 rounded-xl border-2 font-medium text-xs text-left transition-all cursor-pointer ${
                              isQuizSubmitted
                                ? optIdx === cq.correctIndex
                                  ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                                  : isSelected
                                  ? 'bg-rose-950/80 border-rose-500 text-rose-300'
                                  : 'bg-slate-850 border-slate-800 text-slate-500 opacity-50'
                                : isSelected
                                ? 'bg-cerulean-600 border-cerulean-500 text-white shadow-tactile-cerulean'
                                : 'bg-slate-850 border-slate-750 text-slate-300 hover:border-slate-600'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {isQuizSubmitted && (
                      <p className="text-xs text-slate-300 italic pt-1 flex items-start gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                        <span>{cq.explanation}</span>
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {!isQuizSubmitted ? (
                <TactileButton
                  variant="gold"
                  size="lg"
                  fullWidth
                  onClick={() => {
                    soundService.playLevelComplete();
                    setIsQuizSubmitted(true);
                  }}
                  disabled={Object.keys(quizAnswers).length < activeText.comprehensionQuestions.length}
                >
                  Avaluar Respostes
                </TactileButton>
              ) : (
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-750 text-center space-y-3">
                  <div className="text-base font-black text-white">
                    Puntuació: <span className="text-sky-400 font-mono">{calculateScore()} / {activeText.comprehensionQuestions.length}</span> correctes
                  </div>
                  <TactileButton variant="cerulean" size="md" onClick={() => setIsQuizMode(false)}>
                    Tornar al Text
                  </TactileButton>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
