import React, { useState } from 'react';
import { Search, Volume2, BookOpen } from 'lucide-react';
import { FULL_DICTIONARY_ENTRIES } from '../../data/lexicon/fullDictionary';
import { DictionaryEntry } from '../../types/dictionary';
import { CEFRLevel } from '../../types/curriculum';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';

export const DictionaryViewer: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPos, setSelectedPos] = useState<string>('ALL');
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel | 'ALL'>('ALL');
  const [selectedEntry, setSelectedEntry] = useState<DictionaryEntry | null>(FULL_DICTIONARY_ENTRIES[0]);

  const filteredEntries = FULL_DICTIONARY_ENTRIES.filter((entry) => {
    const matchesSearch =
      entry.lemma.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.translationEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.definitionCa.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPos = selectedPos === 'ALL' || entry.pos.startsWith(selectedPos);
    const matchesLevel = selectedLevel === 'ALL' || entry.cefrLevel === selectedLevel;

    return matchesSearch && matchesPos && matchesLevel;
  });

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-8 space-y-6 pb-24 select-none">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-sky-500/20 text-sky-400 border border-sky-500/30 mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            Lexicografia General (IEC / AVL)
          </div>
          <h2 className="text-2xl font-black text-white">Diccionari General & Variació</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Cerca lemes amb transcripció fonètica AFI, variants dialectals i exemples contextuals.
          </p>
        </div>

        <div className="text-right">
          <span className="text-xs font-mono font-bold text-sky-400">
            {filteredEntries.length} entrades trobades
          </span>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="md:col-span-2 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder="Cerca per lema en català o anglès..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-slate-850 border border-slate-750 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-sky-500"
          />
        </div>

        <div className="flex gap-2">
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value as CEFRLevel | 'ALL')}
            className="flex-1 px-3 py-2.5 rounded-2xl bg-slate-850 border border-slate-750 text-white text-xs font-bold focus:outline-none focus:border-sky-500"
          >
            <option value="ALL">Tots els nivells</option>
            <option value="A1">A1</option>
            <option value="A2">A2</option>
            <option value="B1">B1</option>
            <option value="B2">B2</option>
            <option value="C1">C1</option>
            <option value="C2">C2</option>
          </select>

          <select
            value={selectedPos}
            onChange={(e) => setSelectedPos(e.target.value)}
            className="flex-1 px-3 py-2.5 rounded-2xl bg-slate-850 border border-slate-750 text-white text-xs font-bold focus:outline-none focus:border-sky-500"
          >
            <option value="ALL">Totes les categories</option>
            <option value="subst">Substantius</option>
            <option value="adj">Adjectius</option>
            <option value="verb">Verbs</option>
            <option value="adv">Adverbis</option>
          </select>
        </div>
      </div>

      {/* Main Split Layout: List & Detail Pane */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lemmas List */}
        <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
          {filteredEntries.map((entry) => {
            const isSelected = selectedEntry?.id === entry.id;
            return (
              <div
                key={entry.id}
                onClick={() => {
                  soundService.playClick();
                  setSelectedEntry(entry);
                }}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'bg-cerulean-600/30 border-sky-500 text-white shadow-md'
                    : 'bg-slate-850 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div>
                  <div className="font-bold text-sm text-white flex items-center gap-2">
                    <span>{entry.lemma}</span>
                    <span className="text-[10px] font-mono text-sky-400">{entry.ipa}</span>
                  </div>
                  <div className="text-xs text-slate-400 italic truncate max-w-[200px]">
                    {entry.translationEn}
                  </div>
                </div>
                <span className="text-[10px] font-black font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                  {entry.cefrLevel}
                </span>
              </div>
            );
          })}
        </div>

        {/* Selected Lemma Detailed Inspector Card */}
        {selectedEntry ? (
          <div className="lg:col-span-2 p-8 rounded-3xl bg-slate-850 border border-slate-750 shadow-2xl space-y-6">
            <div className="flex items-start justify-between border-b border-slate-800 pb-5">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-3xl font-black text-white">{selectedEntry.lemma}</h3>
                  <button
                    onClick={() => speechService.speak(selectedEntry.lemma)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-400 transition-colors cursor-pointer"
                    title="Pronunciar lema"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-mono text-sm text-sky-400 font-bold">{selectedEntry.ipa}</span>
                  <span className="text-xs text-slate-400">· {selectedEntry.posLabel}</span>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-800 text-amber-300 font-mono">
                    {selectedEntry.cefrLevel}
                  </span>
                </div>
              </div>

              {selectedEntry.plural && (
                <div className="text-right text-xs">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Plural / Formes:</span>
                  <span className="font-bold text-white font-mono">{selectedEntry.plural}</span>
                </div>
              )}
            </div>

            {/* Definition & Translation */}
            <div className="space-y-3">
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-1">
                  Definició Normativa (Català)
                </span>
                <p className="text-sm text-slate-100 leading-relaxed font-medium bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                  {selectedEntry.definitionCa}
                </p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-1">
                  Equivalència Anglesa
                </span>
                <p className="text-sm text-sky-300 font-bold">
                  {selectedEntry.translationEn}
                </p>
              </div>
            </div>

            {/* Dialectal Equivalents */}
            {selectedEntry.dialectVariants && (
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-[10px] font-bold uppercase text-amber-400 tracking-wider block">
                  Variants Dialectals
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {selectedEntry.dialectVariants.valencia && (
                    <div className="text-slate-300">
                      <strong className="text-amber-400">Valencià:</strong> {selectedEntry.dialectVariants.valencia}
                    </div>
                  )}
                  {selectedEntry.dialectVariants.balear && (
                    <div className="text-slate-300">
                      <strong className="text-emerald-400">Balear:</strong> {selectedEntry.dialectVariants.balear}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Context Examples with Audio */}
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-2">
                Exemples Reals d'Ús
              </span>
              <div className="space-y-2">
                {selectedEntry.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="text-slate-100 font-medium">"{ex.catalan}"</div>
                      <div className="text-slate-400 italic text-[11px] mt-0.5">{ex.english}</div>
                    </div>
                    <button
                      onClick={() => speechService.speak(ex.catalan)}
                      className="p-1.5 rounded-xl bg-slate-800 text-sky-400 hover:bg-slate-700 cursor-pointer"
                      title="Escoltar exemple"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
