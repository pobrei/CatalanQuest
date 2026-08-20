import React, { useState } from 'react';
import { Search, Volume2, Filter, BookOpen } from 'lucide-react';
import { EXPANDED_IDIOM_HANDBOOK } from '../../data/handbookData';
import { IdiomEntry } from '../../types/lexicon';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';

export const IdiomDictionary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedIdiom, setSelectedIdiom] = useState<IdiomEntry>(EXPANDED_IDIOM_HANDBOOK[0]);
  const [selectedCefr, setSelectedCefr] = useState<string>('all');

  const filteredIdioms = EXPANDED_IDIOM_HANDBOOK.filter((item) => {
    const matchesSearch =
      item.idiom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.meaning.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.exampleSentence.toLowerCase().includes(searchTerm.toLowerCase());
    if (selectedCefr === 'all') return matchesSearch;
    return matchesSearch && item.cefr === selectedCefr;
  });

  const handleSpeak = (text: string) => {
    soundService.playClick();
    speechService.speak(text);
  };

  const cefrLevels = ['all', 'B1', 'B2', 'C1', 'C2'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full select-none">
      {/* Search & List Column */}
      <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-3xl p-5 flex flex-col h-[520px]">
        {/* Search Input */}
        <div className="relative mb-3">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cercar frase feta (ex: tocar el dos, beure a galet)..."
            className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 font-medium"
          />
        </div>

        {/* Level Filters */}
        <div className="flex items-center gap-1.5 mb-3">
          <Filter className="w-3 h-3 text-slate-400" />
          {cefrLevels.map((lvl) => (
            <button
              key={lvl}
              onClick={() => setSelectedCefr(lvl)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase transition-all cursor-pointer ${
                selectedCefr === lvl
                  ? 'bg-amber-500 text-slate-950 font-black'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {lvl.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Idioms List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {filteredIdioms.map((item) => {
            const isSelected = selectedIdiom.id === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  soundService.playClick();
                  setSelectedIdiom(item);
                }}
                className={`w-full p-3.5 rounded-2xl text-left transition-all flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-600/30 to-slate-800 text-white border border-amber-500/50 shadow-inner'
                    : 'bg-slate-850/60 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <div>
                  <div className="font-black text-sm text-white flex items-center gap-2">
                    {item.idiom}
                    <span className="px-1.5 py-0.2 rounded text-[9px] font-bold font-mono bg-slate-800 text-amber-300 border border-slate-700">
                      {item.cefr}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 truncate max-w-[240px] mt-0.5">
                    {item.meaning}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detail Column */}
      <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between h-[520px]">
        <div>
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
            <div>
              <span className="text-[10px] font-black uppercase text-amber-400 font-mono">
                {selectedIdiom.category || 'Frase Feta Tradicional'} · Nivell {selectedIdiom.cefr}
              </span>
              <h3 className="text-2xl font-black text-white mt-0.5 flex items-center gap-3">
                {selectedIdiom.idiom}
                <button
                  onClick={() => handleSpeak(selectedIdiom.idiom)}
                  className="p-1.5 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-amber-400 transition-colors cursor-pointer"
                  title="Escoltar frase feta"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </h3>
            </div>
            {selectedIdiom.literalMeaning && (
              <div className="text-right text-[11px] text-slate-400 italic">
                Literal: "{selectedIdiom.literalMeaning}"
              </div>
            )}
          </div>

          <div className="space-y-4">
            {/* Meaning Card */}
            <div className="p-4 rounded-2xl bg-slate-850 border border-slate-800">
              <span className="text-[10px] font-bold text-sky-400 uppercase block mb-1">
                Significat Figurat Normatiu
              </span>
              <p className="text-sm font-bold text-white leading-relaxed">
                {selectedIdiom.meaning}
              </p>
            </div>

            {/* Example Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-850 to-slate-800 border border-slate-750">
              <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                Exemple d'Ús en Context
              </span>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-white italic">
                  "{selectedIdiom.exampleSentence}"
                </span>
                <button
                  onClick={() => handleSpeak(selectedIdiom.exampleSentence)}
                  className="p-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md transition-colors cursor-pointer flex-shrink-0 ml-2"
                  title="Escoltar frase d'exemple"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-400">
                {selectedIdiom.exampleEnglish}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
          <BookOpen className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
          <span>El domini de les frases fetes és imprescindible per assolir els nivells C1 i C2 (IEC).</span>
        </div>
      </div>
    </div>
  );
};
