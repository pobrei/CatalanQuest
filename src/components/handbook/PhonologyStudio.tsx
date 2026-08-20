import React, { useState } from 'react';
import { Volume2, Sparkles } from 'lucide-react';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';

interface VowelDetail {
  symbol: string;
  name: string;
  aperture: string;
  position: string;
  description: string;
  examples: { word: string; translation: string }[];
}

const VOWEL_SYSTEM: VowelDetail[] = [
  {
    symbol: '[i]',
    name: 'Vocal anterior tancada',
    aperture: 'Tancada (1r grau)',
    position: 'Anterior / Palatal',
    description: 'Llavis estirats, llengua elevada cap al paladar dur.',
    examples: [
      { word: 'pi', translation: 'pine' },
      { word: 'amic', translation: 'friend' },
    ],
  },
  {
    symbol: '[e]',
    name: 'Vocal anterior semitancada (E tancada)',
    aperture: 'Semitancada (2n grau)',
    position: 'Anterior',
    description: 'S\'escriu amb accent agut (é) quan cal accentuar.',
    examples: [
      { word: 'bé', translation: 'well / asset' },
      { word: 'pera', translation: 'pear' },
      { word: 'cafés (val.)', translation: 'coffees' },
    ],
  },
  {
    symbol: '[ɛ]',
    name: 'Vocal anterior semioberta (E oberta)',
    aperture: 'Semioberta (3r grau)',
    position: 'Anterior',
    description: 'S\'escriu amb accent greu (è). Boca més oberta que per a [e].',
    examples: [
      { word: 'cafè', translation: 'coffee' },
      { word: 'terra', translation: 'earth / ground' },
      { word: 'cel', translation: 'sky / heaven' },
    ],
  },
  {
    symbol: '[a]',
    name: 'Vocal central oberta',
    aperture: 'Oberta (4t grau)',
    position: 'Central',
    description: 'Màxima obertura bucal. S\'escriu amb accent greu (à).',
    examples: [
      { word: 'mà', translation: 'hand' },
      { word: 'pare', translation: 'father' },
    ],
  },
  {
    symbol: '[ə]',
    name: 'Vocal neutra (schwa catalana)',
    aperture: 'Mitjana (reducció àtona)',
    position: 'Central / Mitjana',
    description: 'So genuí del català oriental que resulta de neutralitzar les lletres A i E en síl·laba àtona.',
    examples: [
      { word: 'pare [ˈpaɾə]', translation: 'father' },
      { word: 'casa [ˈkazə]', translation: 'house' },
      { word: 'taula [ˈtawɫə]', translation: 'table' },
    ],
  },
  {
    symbol: '[ɔ]',
    name: 'Vocal posterior semioberta (O oberta)',
    aperture: 'Semioberta (3r grau)',
    position: 'Posterior / Velar',
    description: 'S\'escriu amb accent greu (ò). Llavis arrodonits.',
    examples: [
      { word: 'bo', translation: 'good' },
      { word: 'porta', translation: 'door' },
      { word: 'però', translation: 'but' },
    ],
  },
  {
    symbol: '[o]',
    name: 'Vocal posterior semitancada (O tancada)',
    aperture: 'Semitancada (2n grau)',
    position: 'Posterior',
    description: 'S\'escriu amb accent agut (ó).',
    examples: [
      { word: 'cançó', translation: 'song' },
      { word: 'boca', translation: 'mouth' },
    ],
  },
  {
    symbol: '[u]',
    name: 'Vocal posterior tancada',
    aperture: 'Tancada (1r grau)',
    position: 'Posterior / Velar',
    description: 'Llavis completament arrodonits i abotzinats. S\'escriu amb accent agut (ú).',
    examples: [
      { word: 'llum', translation: 'light' },
      { word: 'músic', translation: 'musician' },
    ],
  },
];

export const PhonologyStudio: React.FC = () => {
  const [selectedVowel, setSelectedVowel] = useState<VowelDetail>(VOWEL_SYSTEM[4]); // [ə] by default

  return (
    <div className="space-y-8 select-none">
      {/* Introduction */}
      <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 shadow-xl space-y-2">
        <h3 className="text-xl font-black text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          Estudi de Fonologia & Quadrilàter Vocàlic
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
          El català oriental disposa d'un sistema vocàlic tònic de 7 vocals més la <strong>vocal neutra [ə]</strong> en posició àtona (o tònica en mallorquí). Exploreu l'obertura, la posició de la llengua i la pronunciació oficial.
        </p>
      </div>

      {/* Interactive Quadrilateral Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {VOWEL_SYSTEM.map((v) => {
          const isSelected = selectedVowel.symbol === v.symbol;
          return (
            <button
              key={v.symbol}
              onClick={() => {
                soundService.playClick();
                setSelectedVowel(v);
                speechService.speak(v.examples[0].word);
              }}
              className={`p-4 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                isSelected
                  ? 'bg-cerulean-600 border-cerulean-400 text-white shadow-tactile-cerulean'
                  : 'bg-slate-850 border-slate-750 text-slate-200 hover:border-slate-600'
              }`}
            >
              <div className="text-2xl font-black font-mono mb-1">{v.symbol}</div>
              <div className="text-[11px] font-bold text-slate-300 truncate">{v.name.split('(')[0]}</div>
              <span className="text-[10px] text-slate-400 font-mono">{v.aperture}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Vowel Details Card */}
      <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-mono font-black text-sky-400">{selectedVowel.symbol}</span>
              <h4 className="text-lg font-black text-white">{selectedVowel.name}</h4>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Posició: <strong className="text-slate-200">{selectedVowel.position}</strong> · Grau: <strong className="text-slate-200">{selectedVowel.aperture}</strong>
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
          {selectedVowel.description}
        </p>

        {/* Word Examples */}
        <div>
          <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-2">
            Exemples de Paraules amb {selectedVowel.symbol}:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {selectedVowel.examples.map((ex, i) => (
              <div
                key={i}
                className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <span className="font-black text-white text-sm">{ex.word}</span>
                  <span className="text-slate-400 italic text-[11px] ml-2">"{ex.translation}"</span>
                </div>
                <button
                  onClick={() => speechService.speak(ex.word)}
                  className="p-1.5 rounded-xl bg-slate-800 text-sky-400 hover:bg-slate-750 cursor-pointer"
                  title="Pronunciar"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
