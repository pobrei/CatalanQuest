import React, { useState, useEffect } from 'react';
import { Volume2, Info, X } from 'lucide-react';
import { speechService, SpeechVoiceStatus } from '../../services/speechService';
import { db, DEFAULT_PROFILE } from '../../db/db';

export const VoiceHelperBanner: React.FC = () => {
  const [voiceStatus, setVoiceStatus] = useState<SpeechVoiceStatus>(speechService.getVoiceStatus());
  const [isDismissed, setIsDismissed] = useState<boolean>(true);
  const [showInstructions, setShowInstructions] = useState<boolean>(false);

  useEffect(() => {
    // Check if user previously dismissed notice
    db.profile.get(DEFAULT_PROFILE.id).then((profile) => {
      if (profile) {
        setIsDismissed(profile.catalanVoiceNoticeDismissed);
      }
    });

    const unsubscribe = speechService.subscribe((status) => {
      setVoiceStatus(status);
    });

    return () => unsubscribe();
  }, []);

  const handleDismiss = async () => {
    setIsDismissed(true);
    const profile = (await db.profile.get(DEFAULT_PROFILE.id)) || DEFAULT_PROFILE;
    await db.profile.put({ ...profile, catalanVoiceNoticeDismissed: true });
  };

  // If Catalan voice is installed or banner dismissed, don't show
  if (voiceStatus.hasCatalanVoice || isDismissed) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-amber-950/80 via-slate-900/90 to-amber-950/80 border border-amber-500/40 rounded-2xl p-4 mb-6 shadow-xl backdrop-blur-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 mt-0.5 flex-shrink-0">
            <Volume2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-amber-200 text-sm">
                Consell de Pronunciació Catalana (macOS / Desktop)
              </h4>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 font-semibold px-2 py-0.5 rounded-full border border-amber-500/30">
                Opcional
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              CatalanQuest reprodueix àudios natius. Per gaudir de la màxima fidelitat acústica, activa la veu catalana natiu al teu ordinador (Jordi / Montserrat).
            </p>

            {showInstructions && (
              <div className="mt-3 bg-slate-950/80 rounded-xl p-3 border border-amber-500/20 text-xs text-slate-300 space-y-2 animate-fadeIn">
                <p className="font-semibold text-amber-300">Com activar la veu en català a macOS:</p>
                <ol className="list-decimal list-inside space-y-1 text-slate-300 pl-1">
                  <li>Obre <strong>Ajustos del Sistema (System Settings)</strong></li>
                  <li>Ves a <strong>Accessibilitat (Accessibility)</strong> &rarr; <strong>Contingut parlat (Spoken Content)</strong></li>
                  <li>A <strong>Veu del sistema (System Voice)</strong>, selecciona <em>Gestionar veus...</em></li>
                  <li>Descarrega la veu en <strong>Català (Jordi o Montserrat)</strong></li>
                </ol>
                <p className="text-[11px] text-slate-400 italic">
                  Sense aquesta veu, l'aplicació utilitza transcripcions fonètiques IPA i el sintetitzador de suport sense cap bloqueig.
                </p>
              </div>
            )}

            <div className="flex items-center gap-3 mt-3">
              <button
                onClick={() => setShowInstructions(!showInstructions)}
                className="text-xs text-amber-400 hover:text-amber-300 font-semibold underline underline-offset-2 flex items-center gap-1 cursor-pointer"
              >
                <Info className="w-3.5 h-3.5" />
                {showInstructions ? 'Amagar instruccions' : 'Veure instruccions pas a pas'}
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={handleDismiss}
          className="text-slate-400 hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
          title="Tancar avís"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
