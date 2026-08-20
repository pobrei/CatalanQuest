import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Volume2, Sparkles, CheckCircle2, HelpCircle, ArrowRight } from 'lucide-react';
import { DialectCode } from '../../types/dialects';
import { DIALECT_PROFILES, DIALECT_LEXICON, DIALECT_GRAMMAR_RULES, DIALECT_QUIZ_BANK } from '../../data/dialects/dialectData';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';
import { TactileButton } from '../common/TactileButton';

export const DialectHub: React.FC = () => {
  const [selectedDialect, setSelectedDialect] = useState<DialectCode>('central');
  const [activeSubTab, setActiveSubTab] = useState<'comparison' | 'grammar' | 'quiz'>('comparison');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Quiz state
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);

  const activeProfile = DIALECT_PROFILES.find((p) => p.code === selectedDialect) || DIALECT_PROFILES[0];

  const filteredLexicon = DIALECT_LEXICON.filter(
    (item) =>
      item.concept.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.english.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.central.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.valencia.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.balear.term.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentQuiz = DIALECT_QUIZ_BANK[quizIndex];

  const handleQuizAnswer = (idx: number) => {
    if (isAnswered) return;
    soundService.playClick();
    setSelectedOption(idx);
    setIsAnswered(true);

    const isCorrect = idx === currentQuiz.correctIndex;
    if (isCorrect) {
      soundService.playSuccess();
      setQuizScore((prev) => prev + 1);
    } else {
      soundService.playError();
    }
  };

  const handleNextQuiz = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    if (quizIndex + 1 < DIALECT_QUIZ_BANK.length) {
      setQuizIndex((prev) => prev + 1);
    } else {
      setQuizIndex(0);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-8 space-y-8 pb-24 select-none">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-amber-500/20 text-amber-400 border border-amber-500/30 mb-3">
            <Compass className="w-3.5 h-3.5" />
            Unitat de la Llengua & Riquesa Dialectal
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Variació Dialectal Catalana
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Descobriu les especificitats fonètiques, lèxiques i morfosintàctiques del <span className="text-sky-400 font-bold">Català Central</span>, el <span className="text-amber-400 font-bold">Valencià (AVL)</span> i el <span className="text-emerald-400 font-bold">Balear</span> segons la normativa oficial de l'Institut d'Estudis Catalans.
          </p>
        </div>

        {/* Dialect Selector Chips */}
        <div className="flex items-center gap-2 bg-slate-950/80 p-1.5 rounded-2xl border border-slate-800 self-stretch sm:self-auto">
          {DIALECT_PROFILES.map((dp) => (
            <button
              key={dp.code}
              onClick={() => {
                soundService.playClick();
                setSelectedDialect(dp.code);
              }}
              className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                selectedDialect === dp.code
                  ? 'bg-cerulean-600 text-white shadow-tactile-cerulean'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
              }`}
            >
              {dp.name}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Dialect Overview Card */}
      <div className="p-6 rounded-3xl bg-slate-850/90 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div>
            <span className="text-[10px] font-black uppercase text-amber-400 tracking-wider">Territori Lingüístic</span>
            <h3 className="text-xl font-black text-white">{activeProfile.nativeName}</h3>
            <p className="text-xs text-slate-400">{activeProfile.region}</p>
          </div>
          <span className="text-xs px-3 py-1 rounded-full bg-slate-800 text-slate-300 font-semibold border border-slate-700">
            {activeProfile.vowelSystemDescription.split('.')[0]}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {activeProfile.keyFeatures.map((feat, idx) => (
            <div key={idx} className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveSubTab('comparison')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'comparison'
              ? 'bg-cerulean-600/20 text-sky-300 border border-sky-500/40'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Taula Comparativa Lèxica
        </button>
        <button
          onClick={() => setActiveSubTab('grammar')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'grammar'
              ? 'bg-cerulean-600/20 text-sky-300 border border-sky-500/40'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Gramàtica & Article Salat
        </button>
        <button
          onClick={() => setActiveSubTab('quiz')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeSubTab === 'quiz'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          Test Dialectal
        </button>
      </div>

      {/* Content Area */}
      {activeSubTab === 'comparison' && (
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Cerca un concepte, paraula o traducció (p. ex. noi, mirall, patata)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-5 py-3 rounded-2xl bg-slate-850 border border-slate-750 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-sky-500"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredLexicon.map((entry) => (
              <div
                key={entry.id}
                className="p-5 rounded-3xl bg-slate-850 border border-slate-750 hover:border-slate-650 transition-all space-y-4 shadow-md"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <h4 className="font-black text-white text-base">{entry.concept}</h4>
                    <span className="text-xs text-slate-400 italic">{entry.english}</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                    {entry.category}
                  </span>
                </div>

                {/* 3 Regional Cards */}
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-3 rounded-2xl bg-sky-950/40 border border-sky-500/30">
                    <span className="text-[10px] font-bold uppercase text-sky-400 block mb-1">Central</span>
                    <div className="font-bold text-white text-sm">{entry.central.term}</div>
                    <span className="text-[10px] font-mono text-sky-300/80">{entry.central.ipa}</span>
                  </div>

                  <div className="p-3 rounded-2xl bg-amber-950/40 border border-amber-500/30">
                    <span className="text-[10px] font-bold uppercase text-amber-400 block mb-1">Valencià</span>
                    <div className="font-bold text-white text-sm">{entry.valencia.term}</div>
                    <span className="text-[10px] font-mono text-amber-300/80">{entry.valencia.ipa}</span>
                  </div>

                  <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30">
                    <span className="text-[10px] font-bold uppercase text-emerald-400 block mb-1">Balear</span>
                    <div className="font-bold text-white text-sm">{entry.balear.term}</div>
                    <span className="text-[10px] font-mono text-emerald-300/80">{entry.balear.ipa}</span>
                  </div>
                </div>

                {/* Example Sentence with Audio */}
                <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs flex items-center justify-between gap-3">
                  <p className="text-slate-300 italic">"{entry.exampleSentenceCentral}"</p>
                  <button
                    onClick={() => speechService.speak(entry.exampleSentenceCentral)}
                    className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-sky-400 flex-shrink-0 cursor-pointer"
                    title="Escoltar frase d'exemple"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === 'grammar' && (
        <div className="space-y-6">
          {DIALECT_GRAMMAR_RULES.map((rule) => (
            <div key={rule.id} className="p-6 rounded-3xl bg-slate-850 border border-slate-750 space-y-4 shadow-lg">
              <div>
                <h4 className="text-lg font-black text-white">{rule.topic}</h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{rule.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-2">
                <div className="p-4 rounded-2xl bg-slate-900 border border-sky-500/30">
                  <span className="text-[10px] font-bold text-sky-400 uppercase block mb-1">Norma Central</span>
                  <p className="text-slate-200">{rule.centralRule}</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900 border border-amber-500/30">
                  <span className="text-[10px] font-bold text-amber-400 uppercase block mb-1">Norma Valenciana (AVL)</span>
                  <p className="text-slate-200">{rule.valenciaRule}</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900 border border-emerald-500/30">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase block mb-1">Norma Balear</span>
                  <p className="text-slate-200">{rule.balearRule}</p>
                </div>
              </div>

              <div className="pt-2">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-2">Exemples Comparatius:</span>
                <div className="space-y-2">
                  {rule.examples.map((ex, i) => (
                    <div key={i} className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                      <div className="text-sky-300"><strong className="text-slate-500">Central:</strong> {ex.central}</div>
                      <div className="text-amber-300"><strong className="text-slate-500">Valencià:</strong> {ex.valencia}</div>
                      <div className="text-emerald-300"><strong className="text-slate-500">Balear:</strong> {ex.balear}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeSubTab === 'quiz' && (
        <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-slate-850 border border-slate-750 shadow-2xl space-y-6 text-center">
          <div className="flex items-center justify-between text-xs text-slate-400 pb-4 border-b border-slate-800">
            <span className="font-bold uppercase tracking-wider text-amber-400">
              Test de Variació Dialectal
            </span>
            <span className="font-mono font-bold">
              Pregunta {quizIndex + 1} de {DIALECT_QUIZ_BANK.length} (Puntuació: {quizScore})
            </span>
          </div>

          <h3 className="text-xl font-black text-white">{currentQuiz.prompt}</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            {currentQuiz.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleQuizAnswer(idx)}
                  disabled={isAnswered}
                  className={`p-4 rounded-2xl border-2 font-bold text-sm transition-all cursor-pointer ${
                    isAnswered
                      ? idx === currentQuiz.correctIndex
                        ? 'bg-emerald-950 border-emerald-500 text-emerald-300'
                        : isSelected
                        ? 'bg-rose-950 border-rose-500 text-rose-300'
                        : 'bg-slate-900 border-slate-800 text-slate-500 opacity-50'
                      : isSelected
                      ? 'bg-cerulean-600 border-cerulean-500 text-white shadow-tactile-cerulean'
                      : 'bg-slate-900 border-slate-750 text-slate-200 hover:border-slate-600'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-2xl bg-slate-900 border border-slate-750 text-xs text-slate-300 text-left leading-relaxed space-y-2"
            >
              <div className="font-bold text-white flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-amber-400" />
                Explicació Dialectal:
              </div>
              <p>{currentQuiz.explanation}</p>
            </motion.div>
          )}

          {isAnswered && (
            <TactileButton variant="gold" size="lg" fullWidth onClick={handleNextQuiz}>
              Següent Pregunta
              <ArrowRight className="w-4 h-4 ml-1" />
            </TactileButton>
          )}
        </div>
      )}
    </div>
  );
};
