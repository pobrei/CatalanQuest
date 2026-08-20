import React, { useState } from 'react';
import { Search, Volume2, Sparkles, Filter } from 'lucide-react';
import { VERB_HANDBOOK_DATABASE } from '../../data/handbookData';
import { VerbConjugationModel } from '../../types/lexicon';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';

export const ConjugationMatrix: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedVerb, setSelectedVerb] = useState<VerbConjugationModel>(VERB_HANDBOOK_DATABASE[0]);
  const [selectedTense, setSelectedTense] = useState<'present' | 'past' | 'imperfect' | 'future' | 'conditional' | 'subjPresent' | 'subjImperfect' | 'imperative'>('present');
  const [filterType, setFilterType] = useState<'all' | 'regular' | 'irregular'>('all');

  const filteredVerbs = VERB_HANDBOOK_DATABASE.filter((v) => {
    const matchesSearch = v.verb.toLowerCase().includes(searchTerm.toLowerCase()) || v.translation.toLowerCase().includes(searchTerm.toLowerCase());
    if (filterType === 'regular') return matchesSearch && v.regular;
    if (filterType === 'irregular') return matchesSearch && !v.regular;
    return matchesSearch;
  });

  const PRONOUNS = ['Jo', 'Tu', 'Ell / Ella', 'Nosaltres', 'Vosaltres', 'Ells / Elles'];
  const IMPERATIVE_PRONOUNS = ['(Tu)', '(Vostè)', '(Nosaltres)', '(Vosaltres)', '(Vostès)'];

  const getTenseForms = (v: VerbConjugationModel): string[] => {
    switch (selectedTense) {
      case 'present':
        return v.presentIndicative;
      case 'past':
        return v.periphrasticPast;
      case 'imperfect':
        return v.imperfectIndicative;
      case 'future':
        return v.future;
      case 'conditional':
        return v.conditional;
      case 'subjPresent':
        return v.presentSubjunctive;
      case 'subjImperfect':
        return v.imperfectSubjunctive;
      case 'imperative':
        return v.imperative;
      default:
        return v.presentIndicative;
    }
  };

  const handleSpeak = (text: string) => {
    soundService.playClick();
    speechService.speak(text);
  };

  const tenses = [
    { id: 'present', label: 'Present d\'Indicatiu' },
    { id: 'past', label: 'Passat Perifràstic' },
    { id: 'imperfect', label: 'Imperfet d\'Indicatiu' },
    { id: 'future', label: 'Futur Simple' },
    { id: 'conditional', label: 'Condicional Simple' },
    { id: 'subjPresent', label: 'Present de Subjuntiu' },
    { id: 'subjImperfect', label: 'Imperfet de Subjuntiu' },
    { id: 'imperative', label: 'Imperatiu' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full select-none">
      {/* Verb Selector List */}
      <div className="lg:col-span-4 bg-slate-900/90 border border-slate-800 rounded-3xl p-4 flex flex-col h-[520px]">
        {/* Search Bar */}
        <div className="relative mb-3">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cercar verb (ex: parlar, ser, fer)..."
            className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 font-medium"
          />
        </div>

        {/* Regular / Irregular Filter Pills */}
        <div className="flex items-center gap-1.5 mb-3">
          <Filter className="w-3 h-3 text-slate-400" />
          {(['all', 'regular', 'irregular'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilterType(f)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase transition-all cursor-pointer ${
                filterType === f
                  ? 'bg-sky-500 text-slate-950 font-black'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {f === 'all' ? 'Tots' : f === 'regular' ? 'Regulars' : 'Irregulars'}
            </button>
          ))}
        </div>

        {/* Verb List */}
        <div className="flex-1 overflow-y-auto space-y-1 pr-1">
          {filteredVerbs.map((v) => {
            const isSelected = selectedVerb.verb === v.verb;
            return (
              <button
                key={v.verb}
                onClick={() => {
                  soundService.playClick();
                  setSelectedVerb(v);
                }}
                className={`w-full p-3 rounded-2xl text-left transition-all flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-sky-600/30 to-cerulean-600/10 text-white border border-sky-500/50 shadow-inner'
                    : 'bg-slate-850/60 text-slate-300 hover:bg-slate-800 border border-transparent'
                }`}
              >
                <div>
                  <div className="font-black text-sm flex items-center gap-1.5">
                    {v.verb}
                    {!v.regular && (
                      <span className="px-1.5 py-0.2 rounded text-[10px] bg-rose-500/20 text-rose-300 font-bold border border-rose-500/30">
                        irreg
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-400 capitalize">{v.translation}</div>
                </div>
                <span className="text-[10px] font-mono text-slate-400 font-semibold uppercase">
                  {v.model}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Conjugation Details View */}
      <div className="lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between h-[520px]">
        <div>
          {/* Header of Active Verb */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-black text-white">{selectedVerb.verb}</h3>
                <button
                  onClick={() => handleSpeak(selectedVerb.verb)}
                  className="p-1.5 rounded-xl bg-slate-800 hover:bg-sky-600 text-sky-400 hover:text-white transition-colors cursor-pointer"
                  title="Escoltar pronunciació de l'infinitiu"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                <span className="font-semibold text-sky-400">Traducció:</span> {selectedVerb.translation} ·{' '}
                <span className="font-semibold text-amber-400">Participi:</span> {selectedVerb.participle} ·{' '}
                <span className="font-semibold text-emerald-400">Gerundi:</span> {selectedVerb.gerund}
              </div>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-black uppercase ${
                selectedVerb.regular
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
              }`}
            >
              {selectedVerb.regular ? 'Regular' : 'Irregular'}
            </span>
          </div>

          {/* Tense Selector Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-4">
            {tenses.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  soundService.playClick();
                  setSelectedTense(t.id as any);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedTense === t.id
                    ? 'bg-amber-500 text-slate-950 font-black shadow-tactile-gold'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Persons Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {getTenseForms(selectedVerb).map((form, idx) => {
              const pronounLabel =
                selectedTense === 'imperative' ? IMPERATIVE_PRONOUNS[idx] : PRONOUNS[idx];
              return (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-slate-850 border border-slate-800 flex items-center justify-between hover:border-sky-500/40 transition-colors"
                >
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      {pronounLabel}
                    </span>
                    <span className="text-base font-black text-white">{form}</span>
                  </div>
                  <button
                    onClick={() => handleSpeak(form)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-sky-600 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    title={`Pronunciar ${form}`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer info note */}
        <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
          <span>Fes clic a la icona d'àudio per escoltar la fonètica en Català Central estàndard (IEC).</span>
        </div>
      </div>
    </div>
  );
};
