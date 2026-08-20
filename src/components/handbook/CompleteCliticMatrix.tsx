import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { speechService } from '../../services/speechService';
import { soundService } from '../../services/soundService';

interface CliticCluster {
  proclitic: string;
  enclitic: string;
  meaning: string;
  exampleProclitic: string;
  exampleEnclitic: string;
  ruleExplanation: string;
}

const CLITIC_COMBINATIONS: Record<string, CliticCluster[]> = {
  'CI + CD': [
    {
      proclitic: "me'l / me l'",
      enclitic: "-me'l / -me-l'",
      meaning: 'to me + masculine singular (it / him)',
      exampleProclitic: "Ell me'l dona cada matí.",
      exampleEnclitic: "Dona-me'l ara mateix!",
      ruleExplanation: "Ordre obligatori: CI (em) + CD (el). L'apòstrof va tan a la dreta com sigui possible.",
    },
    {
      proclitic: "te'ls",
      enclitic: "-te'ls",
      meaning: 'to you + masculine plural (them)',
      exampleProclitic: "No te'ls compris pas.",
      exampleEnclitic: "Compra-te'ls si vols.",
      ruleExplanation: 'Ordre: CI (et) + CD (els).',
    },
    {
      proclitic: "l'hi / la hi",
      enclitic: "-l'hi / -la-hi",
      meaning: 'to him/her (li) + direct object (el/la)',
      exampleProclitic: "L'hi vaig portar ahir.",
      exampleEnclitic: "Porta-l'hi tu mateix.",
      ruleExplanation: "Norma clàssica: el pronom de CI 'li' esdevé 'hi' quan es combina amb el CD definit (el -> l'hi, la -> la hi, els -> els hi, les -> les hi).",
    },
    {
      proclitic: "ens ho",
      enclitic: "-nos-ho",
      meaning: 'to us + neuter (it/that)',
      exampleProclitic: "Ells ens ho van explicar.",
      exampleEnclitic: "Explica-nos-ho amb detall.",
      ruleExplanation: "Ordre: CI (ens) + CD neutre (ho). Enclític pren la forma plena '-nos-'.",
    },
  ],
  'Triplets (3 Pronoms)': [
    {
      proclitic: "te'ns en",
      enclitic: "-te'ns-en",
      meaning: 'Reflexive + 1st plural + partitive/source',
      exampleProclitic: "Te'ns en vas tan d'hora?",
      exampleEnclitic: "Ves-te'ns-en si cal.",
      ruleExplanation: 'Combinació de tres pronoms febles: CI/Reflexiu (et) + Èmfasi (ens) + Pronom partitiu/origen (en).',
    },
    {
      proclitic: "se n'hi",
      enclitic: "-se-n'hi",
      meaning: 'Reflexive (es) + Partitive (en) + Locative (hi)',
      exampleProclitic: "Se n'hi van posar tres grapats.",
      exampleEnclitic: "Posa-se-n'hi més quantitat.",
      ruleExplanation: 'Combinació triple: es + en + hi. Es fusiona enclíticament amb guionet i apòstrof.',
    },
  ],
};

export const CompleteCliticMatrix: React.FC = () => {
  const [selectedGroup, setSelectedGroup] = useState<string>('CI + CD');

  return (
    <div className="space-y-6 select-none">
      {/* Group Selector */}
      <div className="flex gap-2 border-b border-slate-800 pb-3">
        {Object.keys(CLITIC_COMBINATIONS).map((group) => (
          <button
            key={group}
            onClick={() => {
              soundService.playClick();
              setSelectedGroup(group);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedGroup === group
                ? 'bg-cerulean-600/20 text-sky-300 border border-sky-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {group}
          </button>
        ))}
      </div>

      {/* Combinations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CLITIC_COMBINATIONS[selectedGroup].map((cluster, idx) => (
          <div
            key={idx}
            className="p-6 rounded-3xl bg-slate-850 border border-slate-750 hover:border-slate-650 transition-all space-y-4 shadow-lg"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="font-mono text-lg font-black text-sky-300">
                {cluster.proclitic} <span className="text-slate-500">/</span> {cluster.enclitic}
              </div>
              <span className="text-[10px] uppercase font-bold text-amber-400 font-mono">
                {cluster.meaning}
              </span>
            </div>

            {/* Examples Proclitic vs Enclitic */}
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-2">
                <div>
                  <strong className="text-sky-400 block text-[10px] uppercase">Abans del verb (Proclític):</strong>
                  <span className="text-slate-100 font-semibold">{cluster.exampleProclitic}</span>
                </div>
                <button
                  onClick={() => speechService.speak(cluster.exampleProclitic)}
                  className="p-1.5 rounded-xl bg-slate-800 text-sky-400 hover:bg-slate-750 cursor-pointer"
                  title="Pronunciar"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-2">
                <div>
                  <strong className="text-amber-400 block text-[10px] uppercase">Darrere el verb (Enclític):</strong>
                  <span className="text-slate-100 font-semibold">{cluster.exampleEnclitic}</span>
                </div>
                <button
                  onClick={() => speechService.speak(cluster.exampleEnclitic)}
                  className="p-1.5 rounded-xl bg-slate-800 text-amber-400 hover:bg-slate-750 cursor-pointer"
                  title="Pronunciar"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Rule Explanation */}
            <p className="text-[11px] text-slate-300 italic bg-slate-900/40 p-3 rounded-xl border border-slate-800 leading-relaxed">
              {cluster.ruleExplanation}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
