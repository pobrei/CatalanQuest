import React, { useState } from 'react';
import { Layers, Volume2, Sparkles, HelpCircle } from 'lucide-react';
import { PRONOUN_BINARY_MATRIX, PronounCombinationCell } from '../../data/handbookData';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';

export const PronounBinaryChart: React.FC = () => {
  const [selectedCell, setSelectedCell] = useState<PronounCombinationCell>(PRONOUN_BINARY_MATRIX[0]);
  const [filterCi, setFilterCi] = useState<string>('all');

  const ciList = ['all', 'em', 'et', 'li', 'ens', 'us', 'els'];

  const filteredMatrix = PRONOUN_BINARY_MATRIX.filter((item) => {
    if (filterCi === 'all') return true;
    return item.ci.startsWith(filterCi);
  });

  const handleSpeak = (text: string) => {
    soundService.playClick();
    speechService.speak(text);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full select-none">
      {/* Left Table of Combinations */}
      <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-5 flex flex-col h-[520px]">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-sky-400" />
            <h3 className="font-black text-sm text-white uppercase tracking-wider">
              Combinatòria Binària de Pronoms Febles
            </h3>
          </div>
          <span className="text-[11px] text-slate-400 font-mono">CI + CD / Adverbials</span>
        </div>

        {/* CI Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-3">
          <span className="text-[11px] font-bold text-slate-400 uppercase">CI:</span>
          {ciList.map((ci) => (
            <button
              key={ci}
              onClick={() => setFilterCi(ci)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
                filterCi === ci
                  ? 'bg-sky-500 text-slate-950 font-black'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {ci.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Combinations Grid */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {filteredMatrix.map((item, idx) => {
            const isSelected =
              selectedCell.ci === item.ci && selectedCell.cd === item.cd;
            return (
              <button
                key={idx}
                onClick={() => {
                  soundService.playClick();
                  setSelectedCell(item);
                }}
                className={`w-full p-3.5 rounded-2xl text-left transition-all flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-cerulean-600/30 to-slate-800 text-white border border-sky-500/50 shadow-inner'
                    : 'bg-slate-850/70 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="px-2.5 py-1 rounded-xl bg-slate-800 text-amber-300 font-mono font-bold text-xs border border-slate-700">
                    {item.procliticBeforeVerb}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">
                      {item.ci} + {item.cd}
                    </div>
                    <div className="text-[11px] text-slate-400 truncate max-w-[240px]">
                      {item.exampleSentence}
                    </div>
                  </div>
                </div>
                <div className="text-right font-mono text-xs text-sky-400 font-bold">
                  {item.encliticAfterVowel}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Detail Card for Selected Pair */}
      <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between h-[520px]">
        <div>
          <div className="pb-3 border-b border-slate-800 mb-4">
            <span className="text-[10px] font-black uppercase text-amber-400 font-mono">
              Detall Gramatical de la Parella
            </span>
            <h4 className="text-xl font-black text-white mt-0.5">
              {selectedCell.ci} + {selectedCell.cd}
            </h4>
          </div>

          <div className="space-y-4">
            {/* Proclitic & Enclitic Forms Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-2xl bg-slate-850 border border-slate-800">
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                  Proclític (Davant Verb)
                </span>
                <span className="text-base font-mono font-black text-amber-300">
                  {selectedCell.procliticBeforeVerb}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-850 border border-slate-800">
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                  Enclític (Darrere Verb)
                </span>
                <span className="text-base font-mono font-black text-sky-300">
                  {selectedCell.encliticAfterVowel}
                </span>
              </div>
            </div>

            {/* Rule Explanation */}
            <div className="p-4 rounded-2xl bg-slate-850/80 border border-slate-800">
              <div className="flex items-center gap-1.5 text-xs font-bold text-sky-400 mb-1">
                <HelpCircle className="w-3.5 h-3.5" />
                Regla Fonosintàctica
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedCell.ruleExplanation}
              </p>
            </div>

            {/* Example Sentence with Audio */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-850 to-slate-800 border border-slate-750">
              <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                Exemple en Context
              </span>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white">
                  "{selectedCell.exampleSentence}"
                </span>
                <button
                  onClick={() => handleSpeak(selectedCell.exampleSentence)}
                  className="p-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white shadow-md transition-colors cursor-pointer flex-shrink-0 ml-2"
                  title="Escoltar frase d'exemple"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tip */}
        <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
          <span>Regla d'or: CI sempre precedeix CD. L'apòstrof va tan a la dreta com sigui possible.</span>
        </div>
      </div>
    </div>
  );
};
