import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Heart, Gem, Sparkles, Play } from 'lucide-react';
import { UserProfile } from '../types/user';
import { db, MAX_HEARTS } from '../db/db';
import { soundService } from '../services/soundService';
import { TactileButton } from './common/TactileButton';

interface HeartsRefillModalProps {
  profile: UserProfile;
  onClose: () => void;
  onRefillComplete: () => void;
  onStartPracticeRefill: () => void;
}

export const HeartsRefillModal: React.FC<HeartsRefillModalProps> = ({
  profile,
  onClose,
  onRefillComplete,
  onStartPracticeRefill,
}) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleBuyWithGems = async () => {
    if (profile.gems < 50) {
      setErrorMsg('No tens prou gemmes (calen 50).');
      soundService.playError();
      return;
    }

    const updatedProfile: UserProfile = {
      ...profile,
      gems: profile.gems - 50,
      hearts: MAX_HEARTS,
      lastHeartLostTime: null,
    };
    await db.profile.put(updatedProfile);
    soundService.playHeartRefill();
    onRefillComplete();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm select-none">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            <h3 className="text-xl font-black text-white">Recarrega de Cors</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current status */}
        <div className="p-4 rounded-2xl bg-slate-850 border border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-bold uppercase">Cors Actuals:</span>
            <div className="flex items-center gap-1">
              {[...Array(MAX_HEARTS)].map((_, i) => (
                <Heart
                  key={i}
                  className={`w-4 h-4 ${
                    i < profile.hearts
                      ? 'text-rose-500 fill-rose-500'
                      : 'text-slate-600'
                  }`}
                />
              ))}
            </div>
          </div>
          <span className="font-mono font-black text-rose-400 text-sm">
            {profile.hearts}/{MAX_HEARTS}
          </span>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs font-bold text-center">
            {errorMsg}
          </div>
        )}

        {/* Options */}
        <div className="space-y-3">
          {/* Practice Option */}
          <div className="p-4 rounded-2xl bg-slate-850 border border-slate-750 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white text-sm">Practicar per guanyar cors</h4>
                <p className="text-xs text-slate-400">
                  Fes una sessió ràpida de repàs per omplir els cors de franc!
                </p>
              </div>
              <Sparkles className="w-5 h-5 text-amber-400 flex-shrink-0" />
            </div>
            <TactileButton
              variant="emerald"
              size="md"
              fullWidth
              icon={<Play className="w-4 h-4 fill-white" />}
              onClick={() => {
                onClose();
                onStartPracticeRefill();
              }}
            >
              Practicar Ara (Gratis)
            </TactileButton>
          </div>

          {/* Gems Option */}
          <div className="p-4 rounded-2xl bg-slate-850 border border-slate-750 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white text-sm">Recàrrega Instantània</h4>
                <p className="text-xs text-slate-400">
                  Omple els 5 cors immediatament amb gemmes.
                </p>
              </div>
              <div className="flex items-center gap-1 font-mono font-bold text-sky-400 text-sm">
                <Gem className="w-4 h-4 fill-sky-400" />
                50
              </div>
            </div>
            <TactileButton
              variant="gold"
              size="md"
              fullWidth
              disabled={profile.gems < 50}
              onClick={handleBuyWithGems}
            >
              Comprar Recàrrega (50 Gemmes)
            </TactileButton>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
