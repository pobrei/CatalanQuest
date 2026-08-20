import React from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle2, Award } from 'lucide-react';
import { CEFRLevel } from '../types/curriculum';
import { catalanCurriculum } from '../data/catalanCurriculum';

interface LevelSelectorProps {
  activeLevel: CEFRLevel;
  onSelectLevel: (level: CEFRLevel) => void;
  onClose: () => void;
}

export const LevelSelector: React.FC<LevelSelectorProps> = ({
  activeLevel,
  onSelectLevel,
  onClose,
}) => {
  const levels: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  const getBorderColor = (isActive: boolean) => {
    if (isActive) return 'border-sky-400 ring-2 ring-sky-400/50 bg-sky-950/40';
    return 'border-slate-800 hover:border-slate-600 bg-slate-850/80';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white">Marc Europeu Comú (MECR)</h2>
              <p className="text-xs text-slate-400">
                Selecciona el teu nivell d'aprenentatge del català
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Levels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 overflow-y-auto pr-1">
          {levels.map((lvl) => {
            const data = catalanCurriculum[lvl];
            const isActive = activeLevel === lvl;

            return (
              <motion.button
                key={lvl}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  onSelectLevel(lvl);
                  onClose();
                }}
                className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer relative overflow-hidden ${getBorderColor(
                  isActive
                )}`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-base bg-slate-800 text-amber-400 border border-slate-700 shadow-inner font-mono">
                      {lvl}
                    </span>
                    <div>
                      <h4 className="font-extrabold text-white text-base leading-tight">
                        {data.levelInfo.name}
                      </h4>
                      <span className="text-[11px] text-slate-400">
                        {data.units.length} unitats · {data.levelInfo.nativeTitle}
                      </span>
                    </div>
                  </div>

                  {isActive && (
                    <CheckCircle2 className="w-6 h-6 text-sky-400 flex-shrink-0" />
                  )}
                </div>

                <p className="text-xs text-slate-300 line-clamp-2 mt-2 leading-relaxed">
                  {data.levelInfo.subtitle}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-800 text-center">
          <p className="text-xs text-slate-500">
            Pots canviar de nivell en qualsevol moment sense perdre el teu progrés guardat.
          </p>
        </div>
      </motion.div>
    </div>
  );
};
