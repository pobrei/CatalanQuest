import React, { useState, useRef } from 'react';
import { Download, Upload, Volume2, RotateCcw, ShieldCheck, Check, AlertTriangle, Play } from 'lucide-react';
import { UserProfile } from '../types/user';
import { db } from '../db/db';
import { exportProgressToJson, importProgressFromJson, resetAllProgress } from '../db/exportImport';
import { soundService } from '../services/soundService';
import { speechService } from '../services/speechService';
import { TactileButton } from './common/TactileButton';

interface SettingsModalProps {
  profile: UserProfile;
  onRefreshProfile: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ profile, onRefreshProfile }) => {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(profile.soundEnabled);
  const [speechRate, setSpeechRate] = useState<number>(profile.audioSpeechRate || 0.9);
  const [importStatus, setImportStatus] = useState<{ success: boolean; message: string } | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleToggleSound = async () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundService.setMuted(!next);
    await db.profile.put({ ...profile, soundEnabled: next });
    onRefreshProfile();
  };

  const handleSpeechRateChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setSpeechRate(val);
    speechService.setRate(val);
    await db.profile.put({ ...profile, audioSpeechRate: val });
    onRefreshProfile();
  };

  const handleTestSpeech = () => {
    speechService.speak('Bon dia! Benvingut a CatalanQuest.');
  };

  const handleExportBackup = async () => {
    soundService.playSuccess();
    await exportProgressToJson();
  };

  const handleTriggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const content = event.target?.result as string;
      if (content) {
        const result = await importProgressFromJson(content);
        setImportStatus(result);
        if (result.success) {
          soundService.playSuccess();
          onRefreshProfile();
        } else {
          soundService.playError();
        }
      }
    };
    reader.readAsText(file);
  };

  const handleResetData = async () => {
    await resetAllProgress();
    setShowResetConfirm(false);
    onRefreshProfile();
    soundService.playSuccess();
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-8 space-y-8 pb-20 select-none">
      {/* Header Banner */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border border-slate-800 shadow-xl flex items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
              Configuració
            </span>
            <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% Offline & Local
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Ajustos de l'Aplicació i Còpies de Seguretat
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
            Gestiona la persistència de dades a IndexedDB, velocitat de pronúncia catalana i exportació JSON.
          </p>
        </div>
      </div>

      {/* Audio and TTS Settings */}
      <div className="bg-slate-850 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <h3 className="text-lg font-black text-white flex items-center gap-2">
          <Volume2 className="w-5 h-5 text-sky-400" />
          Àudio i Sintetitzador de Veu (Web Speech API)
        </h3>

        <div className="space-y-4">
          {/* Sound FX Toggle */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800">
            <div>
              <div className="font-bold text-white text-sm">Efectes de So (Procedurals)</div>
              <div className="text-xs text-slate-400">
                Sons de retroacció en encerts, errors i celebracions
              </div>
            </div>
            <button
              onClick={handleToggleSound}
              className={`w-14 h-8 rounded-full transition-colors relative cursor-pointer ${
                soundEnabled ? 'bg-emerald-600' : 'bg-slate-700'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full bg-white transition-transform absolute top-1 ${
                  soundEnabled ? 'left-7' : 'left-1'
                }`}
              />
            </button>
          </div>

          {/* Speech Rate Slider */}
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold text-white text-sm">Velocitat de Pronúncia Catalana</div>
                <div className="text-xs text-slate-400">
                  Ajusta la velocitat del sintetitzador de veu
                </div>
              </div>
              <span className="font-mono text-sm font-bold text-sky-400 bg-slate-800 px-3 py-1 rounded-xl border border-slate-700">
                {speechRate.toFixed(2)}x
              </span>
            </div>

            <div className="flex items-center gap-4">
              <input
                type="range"
                min="0.7"
                max="1.2"
                step="0.05"
                value={speechRate}
                onChange={handleSpeechRateChange}
                className="w-full accent-sky-500 cursor-pointer"
              />
              <TactileButton
                variant="slate"
                size="sm"
                icon={<Play className="w-3.5 h-3.5" />}
                onClick={handleTestSpeech}
              >
                Provar
              </TactileButton>
            </div>
          </div>
        </div>
      </div>

      {/* Backup and Restore (JSON Import/Export) */}
      <div className="bg-slate-850 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <h3 className="text-lg font-black text-white flex items-center gap-2">
          <Download className="w-5 h-5 text-amber-400" />
          Còpia de Seguretat i Restauració de Progrés (JSON)
        </h3>

        <p className="text-xs text-slate-300">
          Descarrega un fitxer JSON amb tot el teu progrés (XP, nivells superats, ratxa i llibreta d'errors) o restaura'l en qualsevol dispositiu sense necessitat de connexió al núvol.
        </p>

        {importStatus && (
          <div
            className={`p-4 rounded-2xl border text-xs font-bold flex items-center gap-2 ${
              importStatus.success
                ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
                : 'bg-rose-950/80 border-rose-500/50 text-rose-300'
            }`}
          >
            {importStatus.success ? (
              <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            )}
            <span>{importStatus.message}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TactileButton
            variant="gold"
            size="lg"
            icon={<Download className="w-5 h-5" />}
            onClick={handleExportBackup}
          >
            Exportar Progrés (JSON)
          </TactileButton>

          <div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileImport}
              accept=".json"
              className="hidden"
            />
            <TactileButton
              variant="outline"
              size="lg"
              fullWidth
              icon={<Upload className="w-5 h-5" />}
              onClick={handleTriggerFileInput}
            >
              Importar Còpia (JSON)
            </TactileButton>
          </div>
        </div>
      </div>

      {/* Reset Progress Section */}
      <div className="bg-rose-950/20 border border-rose-500/30 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
        <h3 className="text-lg font-black text-rose-300 flex items-center gap-2">
          <RotateCcw className="w-5 h-5 text-rose-400" />
          Reiniciar Progrés
        </h3>
        <p className="text-xs text-slate-400">
          Aquesta acció esborrarà totes les estadístiques, lliçons completades i la llibreta d'errors guardades en aquest dispositiu.
        </p>

        {!showResetConfirm ? (
          <button
            onClick={() => setShowResetConfirm(true)}
            className="px-4 py-2 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 text-rose-400 border border-rose-500/40 text-xs font-bold transition-colors cursor-pointer"
          >
            Reiniciar totes les dades
          </button>
        ) : (
          <div className="p-4 rounded-2xl bg-slate-900 border border-rose-500 space-y-3">
            <div className="text-xs font-bold text-rose-300">
              Segur que vols reiniciar el progrés? Aquesta acció no es pot desfer.
            </div>
            <div className="flex items-center gap-3">
              <TactileButton variant="rose" size="sm" onClick={handleResetData}>
                Sí, esborrar-ho tot
              </TactileButton>
              <TactileButton variant="slate" size="sm" onClick={() => setShowResetConfirm(false)}>
                Cancel·lar
              </TactileButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
