import React, { useState } from 'react';
import { Volume2, Sparkles, HelpCircle } from 'lucide-react';
import { VOWEL_QUADRILATERAL, VowelQuadEntry } from '../../data/handbookData';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';

export const PhoneticsGuide: React.FC = () => {
  const [selectedVowel, setSelectedVowel] = useState<VowelQuadEntry>(VOWEL_QUADRILATERAL[0]);

  const handleSpeak = (text: string) => {
    soundService.playClick();
    speechService.speak(text);
  };

  const digraphs = [
    { dig: 'tx', ipa: '[tʃ]', ex: 'cotxe [ˈkɔ.tʃə]', tr: 'car' },
    { dig: 'ig', ipa: '[tʃ]', ex: 'mig [ˈmitʃ]', tr: 'half / middle' },
    { dig: 'tj / tg', ipa: '[dʒ]', ex: 'platja [ˈpla.dʒə], metge [ˈmɛ.dʒə]', tr: 'beach, doctor' },
    { dig: 'll', ipa: '[ʎ]', ex: 'lluna [ˈʎu.nə]', tr: 'moon' },
    { dig: 'l·l', ipa: '[lː]', ex: 'novel·la [nuˈβɛl.lə]', tr: 'novel' },
    { dig: 'ny', ipa: '[ɲ]', ex: 'muntanya [munˈta.ɲə]', tr: 'mountain' },
    { dig: 'ss / ç / c', ipa: '[s]', ex: 'gos [ˈgɔs], plaça [ˈpla.sə]', tr: 'dog, square' },
    { dig: 'z / s sonora', ipa: '[z]', ex: 'casa [ˈka.zə], zona [ˈzɔ.nə]', tr: 'house, zone' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full select-none">
      {/* Vowel Quadrilateral Interactive Map */}
      <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-5 flex flex-col justify-between h-[520px]">
        <div>
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h3 className="font-black text-sm text-white uppercase tracking-wider">
                El Quadrilàter Vocàlic del Català Central
              </h3>
            </div>
            <span className="text-[11px] text-sky-400 font-mono font-bold">8 Sons Fonètics</span>
          </div>

          {/* Quadrilateral Visual Grid */}
          <div className="grid grid-cols-3 gap-2.5 my-2">
            {VOWEL_QUADRILATERAL.map((v) => {
              const isSelected = selectedVowel.ipa === v.ipa;
              return (
                <button
                  key={v.ipa}
                  onClick={() => {
                    soundService.playClick();
                    setSelectedVowel(v);
                  }}
                  className={`p-3 rounded-2xl text-center transition-all cursor-pointer flex flex-col items-center justify-between ${
                    isSelected
                      ? 'bg-gradient-to-tr from-amber-500 to-amber-600 text-slate-950 font-black shadow-tactile-gold scale-105'
                      : 'bg-slate-850 hover:bg-slate-800 text-white border border-slate-750'
                  }`}
                >
                  <div className="font-mono text-xl font-black">{v.ipa}</div>
                  <div className="text-[11px] font-bold mt-1 opacity-90 truncate max-w-[90px]">
                    {v.letter}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSpeak(v.audioSampleWord);
                    }}
                    className={`mt-2 p-1.5 rounded-lg transition-colors cursor-pointer ${
                      isSelected ? 'bg-slate-950/20 text-slate-950 hover:bg-slate-950/30' : 'bg-slate-800 text-sky-400 hover:bg-sky-600 hover:text-white'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </button>
              );
            })}
          </div>

          {/* Digraphs Strip */}
          <div className="mt-3 pt-3 border-t border-slate-800">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Dígrafs i Sons Consonàntics Clau
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {digraphs.map((d, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSpeak(d.ex.split(' ')[0])}
                  className="p-2 rounded-xl bg-slate-850 border border-slate-800 hover:border-sky-500 text-left transition-colors cursor-pointer"
                >
                  <div className="font-mono text-xs font-black text-amber-300">{d.dig} {d.ipa}</div>
                  <div className="text-[10px] text-slate-400 truncate">{d.ex.split(' ')[0]}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-2 border-t border-slate-800">
          <HelpCircle className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
          <span>Fes clic a qualsevol dígraf o vocal per reproduir la pronúncia estàndard.</span>
        </div>
      </div>

      {/* Right Detail Card for Selected Vowel */}
      <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between h-[520px]">
        <div>
          <div className="pb-3 border-b border-slate-800 mb-4">
            <span className="text-[10px] font-black uppercase text-amber-400 font-mono">
              Fitxa Fonètica
            </span>
            <h4 className="text-2xl font-black text-white mt-0.5 flex items-center gap-2">
              <span className="font-mono text-sky-400">{selectedVowel.ipa}</span>
              <span className="text-base text-slate-300 font-normal">({selectedVowel.letter})</span>
            </h4>
          </div>

          <div className="space-y-4">
            <div className="p-3.5 rounded-2xl bg-slate-850 border border-slate-800 space-y-1.5">
              <div className="text-xs text-slate-300">
                <span className="font-bold text-slate-400 uppercase text-[10px] block">Nom Fonètic:</span>
                {selectedVowel.name}
              </div>
              <div className="text-xs text-slate-300">
                <span className="font-bold text-slate-400 uppercase text-[10px] block">Obertura & Posició:</span>
                {selectedVowel.aperture} · {selectedVowel.position}
              </div>
            </div>

            {/* Audio Word Sample */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-850 to-slate-800 border border-slate-750">
              <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                Paraula Model
              </span>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-lg font-black text-white">{selectedVowel.audioSampleWord}</span>
                  <span className="text-xs text-slate-400 ml-2">({selectedVowel.translation})</span>
                </div>
                <button
                  onClick={() => handleSpeak(selectedVowel.audioSampleWord)}
                  className="p-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white shadow-md transition-colors cursor-pointer"
                  title="Escoltar paraula model"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Examples List */}
            <div className="p-4 rounded-2xl bg-slate-850 border border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 uppercase block mb-2">
                Exemples en Català
              </span>
              <div className="space-y-1.5">
                {selectedVowel.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleSpeak(ex.split(' ')[0])}
                    className="flex items-center justify-between text-xs text-slate-200 hover:text-sky-300 cursor-pointer transition-colors"
                  >
                    <span className="font-semibold">{ex}</span>
                    <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400">
          En català central, "a" i "e" àtones es pronuncien sempre com a vocal neutra [ə].
        </div>
      </div>
    </div>
  );
};
