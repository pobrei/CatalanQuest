import React from 'react';
import { Volume2, Sparkles } from 'lucide-react';
import { speechService } from '../../services/speechService';

interface DiacriticPair {
  accented: string;
  accentedMeaning: string;
  unaccented: string;
  unaccentedMeaning: string;
  exampleSentence: string;
}

const IEC_DIACRITICS: DiacriticPair[] = [
  {
    accented: 'bé / béns',
    accentedMeaning: 'Adverbi de manera / Riquesa material',
    unaccented: 'be / bens',
    unaccentedMeaning: 'Xai (animal oví) / Lletra de l\'alfabet',
    exampleSentence: 'Ho has fet molt bé, però vigila amb els béns de la família.',
  },
  {
    accented: 'déu / déus',
    accentedMeaning: 'Divinitat suprema',
    unaccented: 'deu / deus',
    unaccentedMeaning: 'Número 10 / Font d\'aigua / Forma del verb deure',
    exampleSentence: 'Pregava a Déu mentre comptava fins a deu.',
  },
  {
    accented: 'és',
    accentedMeaning: 'Forma del verb ser (3a pers. sing. present)',
    unaccented: 'es',
    unaccentedMeaning: 'Pronom reflexiu feble (es renta)',
    exampleSentence: 'Aquest llibre és el que es va publicar ahir.',
  },
  {
    accented: 'mà / mans',
    accentedMeaning: 'Part extrema del braç',
    unaccented: 'ma',
    unaccentedMeaning: 'Possessiu àton femení (ma mare)',
    exampleSentence: 'Em va agafar la mà davant de ma mare.',
  },
  {
    accented: 'més',
    accentedMeaning: 'Adverbi de quantitat (més gran)',
    unaccented: 'mes / mesos',
    unaccentedMeaning: 'Part de l\'any (mes de maig)',
    exampleSentence: 'Aquest mes hem d\'estudiar més hores.',
  },
  {
    accented: 'món / móns',
    accentedMeaning: 'El planeta Terra / L\'univers',
    unaccented: 'mon',
    unaccentedMeaning: 'Possessiu àton masculí (mon pare)',
    exampleSentence: 'Mon pare ha viatjat per tot el món.',
  },
  {
    accented: 'pèl / pèls',
    accentedMeaning: 'Filament de la pell dels mamífers',
    unaccented: 'pel / pels',
    unaccentedMeaning: 'Contracció de per + el (pel camí)',
    exampleSentence: 'El gat anava pel carrer amb el pèl moll.',
  },
  {
    accented: 'què',
    accentedMeaning: 'Pronom interrogatiu o relatiu tònic precedit de preposició',
    unaccented: 'que',
    unaccentedMeaning: 'Conjunció subordinant o relatiu àton',
    exampleSentence: 'De què parles? Sé que no és veritat.',
  },
  {
    accented: 'sé',
    accentedMeaning: 'Forma del verb saber (1a pers. sing. present)',
    unaccented: 'se',
    unaccentedMeaning: 'Pronom feble reflexiu variant (se\'n va)',
    exampleSentence: 'Jo sé que ell se\'n vol anar.',
  },
  {
    accented: 'sí / sís',
    accentedMeaning: 'Adverbi d\'afirmació',
    unaccented: 'si / sis',
    unaccentedMeaning: 'Conjunció condicional / Nota musical / Pronom reflexiu tònic',
    exampleSentence: 'Va dir que sí, que si volia podia venir.',
  },
  {
    accented: 'sòl / sòls',
    accentedMeaning: 'Superfície de la terra / Terreny',
    unaccented: 'sol / sols',
    unaccentedMeaning: 'Astre rei / Sense companyia / Adverbi (només)',
    exampleSentence: 'El sol brilla sobre el sòl de la comarca.',
  },
  {
    accented: 'són',
    accentedMeaning: 'Forma del verb ser (3a pers. pl. present)',
    unaccented: 'son',
    unaccentedMeaning: 'Gana de dormir / Possessiu àton (son pare)',
    exampleSentence: 'Aquests nois són els qui tenen son.',
  },
  {
    accented: 'té',
    accentedMeaning: 'Forma del verb tenir (3a pers. sing. present)',
    unaccented: 'te / tes',
    unaccentedMeaning: 'Infusió / Pronom feble (te\'l dono) / Lletra T',
    exampleSentence: 'Ella té molta set i beu una tassa de te.',
  },
  {
    accented: 'ús / usos',
    accentedMeaning: 'Acció d\'utilitzar una cosa',
    unaccented: 'us',
    unaccentedMeaning: 'Pronom feble de 2a persona del plural (us veig)',
    exampleSentence: 'Us recomano fer un bon ús del diccionari.',
  },
  {
    accented: 'vós',
    accentedMeaning: 'Pronom personal de respecte o tractament tradicional',
    unaccented: 'vos',
    unaccentedMeaning: 'Pronom feble enclític (anau-vos-en)',
    exampleSentence: 'Vós sou l\'hereu que vos va salvar.',
  },
];

export const DiacriticsGuide: React.FC = () => {
  return (
    <div className="space-y-8 select-none">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 shadow-xl space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-rose-500/20 text-rose-400 border border-rose-500/30">
          <Sparkles className="w-3.5 h-3.5" />
          Reforma Ortogràfica de l'Institut d'Estudis Catalans (2016)
        </div>
        <h3 className="text-xl font-black text-white">Els 15 Accents Diacrítics Oficials</h3>
        <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
          La reforma normativa de l'IEC va reduir la llista d'accents diacrítics a només <strong>15 paraules monosíl·labes</strong> (i els seus plurals). Paraules com <em>fe, net, deu (número), sec, rodo, res</em> ja <strong>NO</strong> porten accent diacrític.
        </p>
      </div>

      {/* Grid of 15 Diacritics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {IEC_DIACRITICS.map((item, idx) => (
          <div
            key={idx}
            className="p-5 rounded-3xl bg-slate-850 border border-slate-750 hover:border-slate-650 transition-all space-y-3 shadow-md"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="font-mono text-xl font-black text-amber-300">{item.accented}</span>
              <span className="font-mono text-sm text-slate-400 font-bold">vs</span>
              <span className="font-mono text-xl font-black text-sky-300">{item.unaccented}</span>
            </div>

            <div className="text-xs space-y-1.5">
              <div>
                <strong className="text-amber-400">{item.accented}:</strong>{' '}
                <span className="text-slate-300">{item.accentedMeaning}</span>
              </div>
              <div>
                <strong className="text-sky-400">{item.unaccented}:</strong>{' '}
                <span className="text-slate-300">{item.unaccentedMeaning}</span>
              </div>
            </div>

            <div className="p-2.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-2 text-xs">
              <p className="text-slate-200 italic">"{item.exampleSentence}"</p>
              <button
                onClick={() => speechService.speak(item.exampleSentence)}
                className="p-1.5 rounded-xl bg-slate-800 text-sky-400 hover:bg-slate-700 cursor-pointer flex-shrink-0"
                title="Escoltar frase d'exemple"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
