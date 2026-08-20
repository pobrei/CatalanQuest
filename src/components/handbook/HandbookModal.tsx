import React, { useState } from 'react';
import { BookMarked, Sparkles, Layers, Volume2, Table, BookOpen } from 'lucide-react';
import { ConjugationMatrix } from './ConjugationMatrix';
import { PronounBinaryChart } from './PronounBinaryChart';
import { CompleteCliticMatrix } from './CompleteCliticMatrix';
import { PhonologyStudio } from './PhonologyStudio';
import { PhoneticsGuide } from './PhoneticsGuide';
import { DiacriticsGuide } from './DiacriticsGuide';
import { IdiomDictionary } from './IdiomDictionary';
import { soundService } from '../../services/soundService';

export type HandbookTab =
  | 'verbs'
  | 'pronouns'
  | 'clitics'
  | 'phonology'
  | 'phonetics'
  | 'diacritics'
  | 'idioms';

export const HandbookModal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<HandbookTab>('verbs');

  const tabs: { id: HandbookTab; label: string; icon: React.ReactNode }[] = [
    { id: 'verbs', label: 'Conjugador Verbal', icon: <Table className="w-4 h-4" /> },
    { id: 'pronouns', label: 'Matriu CI × CD', icon: <Layers className="w-4 h-4" /> },
    { id: 'clitics', label: 'Triplets & Clítics', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'phonology', label: 'Quadrilàter Vocàlic', icon: <Volume2 className="w-4 h-4" /> },
    { id: 'phonetics', label: 'Fonètica & Dígrafs', icon: <Volume2 className="w-4 h-4" /> },
    { id: 'diacritics', label: '15 Diacrítics IEC', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'idioms', label: 'Frases Fetes & Refranys', icon: <BookMarked className="w-4 h-4" /> },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-8 space-y-6 pb-24 select-none">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-sky-500/20 text-sky-400 border border-sky-500/30 mb-2">
            <BookMarked className="w-3.5 h-3.5" />
            Manual Normatiu IEC / CPNL
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Manual de Referència & Taules Gramaticals
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Consulteu el conjugador complet, les combinacions de pronoms binaris i triples, el sistema fonològic i els 15 diacrítics oficials.
          </p>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => {
              soundService.playClick();
              setActiveTab(t.id);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === t.id
                ? 'bg-cerulean-600/30 text-sky-300 border border-sky-500/50 shadow-inner'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Dynamic Content Pane */}
      <div className="pt-2">
        {activeTab === 'verbs' && <ConjugationMatrix />}
        {activeTab === 'pronouns' && <PronounBinaryChart />}
        {activeTab === 'clitics' && <CompleteCliticMatrix />}
        {activeTab === 'phonology' && <PhonologyStudio />}
        {activeTab === 'phonetics' && <PhoneticsGuide />}
        {activeTab === 'diacritics' && <DiacriticsGuide />}
        {activeTab === 'idioms' && <IdiomDictionary />}
      </div>
    </div>
  );
};
