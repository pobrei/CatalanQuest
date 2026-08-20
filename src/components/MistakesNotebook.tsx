import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, RefreshCw, BookOpen, Trash2 } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, markMistakeResolved } from '../db/db';
import { MistakeEntry } from '../types/user';
import { CEFRLevel } from '../types/curriculum';
import { soundService } from '../services/soundService';
import { TactileButton } from './common/TactileButton';

// Game Engines for retrying
import { WordMatch } from './engines/WordMatch';
import { SentenceBuilder } from './engines/SentenceBuilder';
import { PronounCombinator } from './engines/PronounCombinator';
import { ErrorCorrector } from './engines/ErrorCorrector';
import { AudioListening } from './engines/AudioListening';
import { MultipleChoice } from './engines/MultipleChoice';

export const MistakesNotebook: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'unresolved' | 'resolved'>('unresolved');
  const [levelFilter, setLevelFilter] = useState<CEFRLevel | 'all'>('all');
  const [activeReviewMistake, setActiveReviewMistake] = useState<MistakeEntry | null>(null);

  const mistakes = useLiveQuery(async () => {
    return await db.mistakes.orderBy('timestamp').reverse().toArray();
  }, []) || [];

  const filteredMistakes = mistakes.filter((m) => {
    if (selectedFilter === 'unresolved' && m.resolved) return false;
    if (selectedFilter === 'resolved' && !m.resolved) return false;
    if (levelFilter !== 'all' && m.levelId !== levelFilter) return false;
    return true;
  });

  const unresolvedCount = mistakes.filter((m) => !m.resolved).length;

  const handleStartReview = (mistake: MistakeEntry) => {
    setActiveReviewMistake(mistake);
  };

  const handleReviewAnswer = async (isCorrect: boolean) => {
    if (!activeReviewMistake) return;

    if (isCorrect) {
      soundService.playSuccess();
      await markMistakeResolved(activeReviewMistake.id);
      setActiveReviewMistake(null);
    } else {
      soundService.playError();
    }
  };

  const handleClearAllResolved = async () => {
    const resolvedIds = mistakes.filter((m) => m.resolved).map((m) => m.id);
    await db.mistakes.bulkDelete(resolvedIds);
  };

  const renderReviewEngine = (mistake: MistakeEntry) => {
    const q = mistake.question;
    switch (q.type) {
      case 'word-match':
        return <WordMatch question={q} onAnswer={handleReviewAnswer} />;
      case 'sentence-builder':
        return <SentenceBuilder question={q} onAnswer={handleReviewAnswer} />;
      case 'pronoun-combinator':
        return <PronounCombinator question={q} onAnswer={handleReviewAnswer} />;
      case 'error-corrector':
        return <ErrorCorrector question={q} onAnswer={handleReviewAnswer} />;
      case 'audio-listening':
        return <AudioListening question={q} onAnswer={handleReviewAnswer} />;
      case 'multiple-choice':
        return <MultipleChoice question={q} onAnswer={handleReviewAnswer} />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-8 space-y-8 pb-20 select-none">
      {/* Review Active Modal */}
      {activeReviewMistake && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
                  Pràctica de Repàs ({activeReviewMistake.levelId})
                </span>
                <h3 className="text-xl font-black text-white">
                  {activeReviewMistake.lessonTitle}
                </h3>
              </div>
              <button
                onClick={() => setActiveReviewMistake(null)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold"
              >
                Sortir
              </button>
            </div>

            <div className="py-2">{renderReviewEngine(activeReviewMistake)}</div>
          </motion.div>
        </div>
      )}

      {/* Header Banner */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-rose-950/50 via-slate-900 to-rose-950/30 border border-rose-500/30 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-rose-500/20 text-rose-400 border border-rose-500/30">
              Llibreta d'Errors
            </span>
            <span className="text-xs text-slate-400 font-semibold">
              {unresolvedCount} pendents de resoldre
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Transforma els errors en mestratge
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
            Cada vegada que comets un error en una lliçó, es desa automàticament aquí a la base de dades local. Revisa'ls i supera'ls per netejar la llibreta!
          </p>
        </div>

        {unresolvedCount > 0 && (
          <TactileButton
            variant="rose"
            size="lg"
            icon={<RefreshCw className="w-4 h-4" />}
            onClick={() => {
              const firstUnresolved = mistakes.find((m) => !m.resolved);
              if (firstUnresolved) handleStartReview(firstUnresolved);
            }}
          >
            Revisa el 1r Error
          </TactileButton>
        )}
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-850 p-4 rounded-2xl border border-slate-800">
        {/* Status Filter */}
        <div className="flex items-center gap-2">
          {(['unresolved', 'all', 'resolved'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs capitalize transition-all cursor-pointer ${
                selectedFilter === filter
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {filter === 'unresolved'
                ? `Pendents (${unresolvedCount})`
                : filter === 'resolved'
                ? 'Resolts'
                : 'Tots'}
            </button>
          ))}
        </div>

        {/* Level Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {(['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevelFilter(lvl)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer ${
                levelFilter === lvl
                  ? 'bg-sky-500 text-slate-950 font-black'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {lvl.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Mistakes List */}
      <div className="space-y-4">
        {filteredMistakes.length === 0 ? (
          <div className="bg-slate-900/60 rounded-3xl border border-slate-800 p-12 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="text-xl font-black text-white">Cap error pendent!</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              La teva llibreta d'errors està completament neta. Continua fent lliçons al mapa de curs!
            </p>
          </div>
        ) : (
          filteredMistakes.map((mistake) => (
            <motion.div
              key={mistake.id}
              layout
              className={`p-5 rounded-2xl border-2 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                mistake.resolved
                  ? 'bg-slate-850/60 border-emerald-500/30 opacity-70'
                  : 'bg-slate-850 border-slate-700 hover:border-rose-500/50 shadow-md'
              }`}
            >
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase font-mono bg-rose-500/20 text-rose-300 border border-rose-500/30">
                    {mistake.levelId}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold truncate">
                    {mistake.unitTitle} · {mistake.lessonTitle}
                  </span>
                  {mistake.resolved && (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      <CheckCircle2 className="w-3 h-3" /> Resolt
                    </span>
                  )}
                </div>

                <div className="text-base font-bold text-white leading-snug">
                  {mistake.question.prompt}
                </div>

                <div className="text-xs text-slate-300 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 flex items-start gap-2">
                  <BookOpen className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>{mistake.explanation}</span>
                </div>
              </div>

              {!mistake.resolved ? (
                <TactileButton
                  variant="rose"
                  size="sm"
                  icon={<RefreshCw className="w-3.5 h-3.5" />}
                  onClick={() => handleStartReview(mistake)}
                >
                  Resoldre
                </TactileButton>
              ) : (
                <div className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  Superat!
                </div>
              )}
            </motion.div>
          ))
        )}
      </div>

      {/* Clear resolved mistakes button */}
      {mistakes.some((m) => m.resolved) && (
        <div className="pt-4 flex justify-end">
          <button
            onClick={handleClearAllResolved}
            className="text-xs text-slate-400 hover:text-rose-400 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            Netejar errors ja resolts
          </button>
        </div>
      )}
    </div>
  );
};
