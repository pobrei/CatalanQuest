import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, X, Volume2, Sparkles, AlertTriangle, Play, HelpCircle } from 'lucide-react';
import { GrammarTheoryCard } from '../types/curriculum';
import { speechService } from '../services/speechService';
import { soundService } from '../services/soundService';
import { TactileButton } from './common/TactileButton';

interface GrammarTheoryModalProps {
  theory: GrammarTheoryCard;
  onClose: () => void;
  onStartLesson?: () => void;
}

export const GrammarTheoryModal: React.FC<GrammarTheoryModalProps> = ({
  theory,
  onClose,
  onStartLesson,
}) => {
  const handleSpeak = (text: string) => {
    soundService.playClick();
    speechService.speak(text);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md select-none overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-3xl bg-slate-900 border-2 border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-lg flex-shrink-0">
              <BookOpen className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase font-mono bg-sky-500/20 text-sky-300 border border-sky-500/30">
                  {theory.cefrLevel}
                </span>
                <span className="text-xs text-slate-400 font-semibold">{theory.subtitle}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">{theory.title}</h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Summary Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-850 border border-slate-800">
          <div className="flex items-center gap-2 text-sky-400 font-bold text-xs uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Resum de la Regla
          </div>
          <p className="text-sm text-slate-200 leading-relaxed font-medium">
            {theory.summary}
          </p>
          {theory.phoneticNote && (
            <div className="mt-3 pt-3 border-t border-slate-750 text-xs font-mono text-amber-300 flex items-center gap-2">
              <span className="font-bold uppercase text-[10px] bg-amber-500/20 px-2 py-0.5 rounded">
                Fonètica:
              </span>
              {theory.phoneticNote}
            </div>
          )}
        </div>

        {/* Grammar Table if available */}
        {theory.grammarTable && (
          <div className="rounded-2xl border border-slate-800 overflow-hidden bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-800 text-slate-300 font-black uppercase tracking-wider">
                  <tr>
                    {theory.grammarTable.headers.map((h, i) => (
                      <th key={i} className="p-3">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {theory.grammarTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-850/50 transition-colors">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="p-3 text-slate-200 font-medium">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Rules Breakdown & Audio Examples */}
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
            Normes i Exemples Pràctics
          </h3>
          {theory.rules.map((rule, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-850/70 border border-slate-800 space-y-3">
              <div className="font-black text-sm text-white flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-sky-400" />
                {rule.title}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{rule.explanation}</p>

              {rule.examples && rule.examples.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  {rule.examples.map((ex, exIdx) => (
                    <div
                      key={exIdx}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/80 border border-slate-750"
                    >
                      <div>
                        <div className="text-xs font-bold text-white flex items-center gap-2">
                          <span>{ex.catalan}</span>
                          {ex.highlight && (
                            <span className="text-[10px] font-mono text-amber-300 bg-amber-500/20 px-1.5 py-0.2 rounded font-bold">
                              {ex.highlight}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-400">{ex.english}</div>
                      </div>
                      <button
                        onClick={() => handleSpeak(ex.catalan)}
                        className="p-1.5 rounded-lg bg-slate-700 hover:bg-sky-600 text-sky-300 hover:text-white transition-colors cursor-pointer"
                        title="Escoltar pronunciació"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Common Mistakes Warning ("Alerta amb...") */}
        {theory.commonMistakes && theory.commonMistakes.length > 0 && (
          <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/30 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-black text-xs uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              Alerta amb els Errors Freqüents
            </div>
            {theory.commonMistakes.map((mistake, idx) => (
              <div key={idx} className="text-xs space-y-1">
                <div className="flex items-center gap-2">
                  <span className="line-through text-rose-400 font-bold">{mistake.incorrect}</span>
                  <span className="text-slate-400 font-bold">→</span>
                  <span className="text-emerald-400 font-bold">{mistake.correct}</span>
                </div>
                <p className="text-slate-300 text-[11px]">{mistake.explanation}</p>
              </div>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors cursor-pointer"
          >
            Tancar Teoria
          </button>
          {onStartLesson && (
            <TactileButton variant="cerulean" size="md" onClick={onStartLesson}>
              <Play className="w-4 h-4 fill-current" />
              Començar Lliçó
            </TactileButton>
          )}
        </div>
      </motion.div>
    </div>
  );
};
