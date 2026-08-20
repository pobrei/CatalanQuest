import { Flame, Gem, Heart, Volume2, VolumeX, ChevronDown } from 'lucide-react';
import { UserProfile } from '../types/user';
import { soundService } from '../services/soundService';

interface NavbarProps {
  profile: UserProfile;
  onOpenLevelSelector: () => void;
  onOpenHeartsRefill: () => void;
  onToggleSound: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  onOpenLevelSelector,
  onOpenHeartsRefill,
  onToggleSound,
}) => {
  return (
    <header className="h-16 w-full border-b border-slate-800/60 bg-slate-900/60 backdrop-blur-xl px-6 flex items-center justify-between z-30 select-none flex-shrink-0">
      {/* Left: Active CEFR Level Selector Pill */}
      <button
        onClick={() => {
          soundService.playClick();
          onOpenLevelSelector();
        }}
        className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-2xl bg-slate-850/80 hover:bg-slate-800 border border-slate-750/80 hover:border-sky-500/40 transition-all cursor-pointer shadow-sm group"
        title="Canviar de Nivell MECR"
      >
        <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-sky-500 to-cerulean-600 flex items-center justify-center text-white font-mono font-black text-xs shadow-md">
          {profile.activeLevel}
        </div>
        <div className="text-left">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Nivell Actiu
          </div>
          <div className="text-xs font-black text-white group-hover:text-sky-300 transition-colors flex items-center gap-1">
            <span>{profile.activeLevel} · MECR</span>
            <ChevronDown className="w-3 h-3 text-slate-400 group-hover:translate-y-0.5 transition-transform" />
          </div>
        </div>
      </button>

      {/* Right: Gamification Badges & Audio Control */}
      <div className="flex items-center gap-3">
        {/* Streak Counter Pill */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-orange-950/20 border border-orange-500/30 text-orange-400 font-mono font-bold text-xs shadow-sm">
          <Flame className="w-4 h-4 fill-orange-400 text-orange-500 animate-pulse" />
          <span className="font-black">{profile.streakDays}</span>
          <span className="text-[10px] uppercase text-orange-400/80 font-sans font-semibold hidden sm:inline">
            Dies
          </span>
        </div>

        {/* Gems Balance Pill */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-amber-950/20 border border-amber-500/30 text-amber-300 font-mono font-bold text-xs shadow-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/10 to-transparent -translate-x-full animate-shimmer" />
          <Gem className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="font-black">{profile.gems}</span>
        </div>

        {/* 5-Heart Life Gauge with Click to Refill */}
        <button
          onClick={() => {
            soundService.playClick();
            onOpenHeartsRefill();
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-rose-950/20 hover:bg-rose-900/30 border border-rose-500/30 hover:border-rose-500/50 text-rose-400 font-mono font-bold text-xs transition-all cursor-pointer shadow-sm group"
          title="Gestió de Vides i Recàrrega de Cors"
        >
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Heart
                key={i}
                className={`w-3.5 h-3.5 transition-transform ${
                  i < profile.hearts
                    ? 'fill-rose-500 text-rose-500 group-hover:scale-110'
                    : 'text-slate-700 fill-slate-800'
                }`}
              />
            ))}
          </div>
          <span className="font-black ml-1 text-rose-300">{profile.hearts}/5</span>
        </button>

        {/* Audio FX Toggle */}
        <button
          onClick={() => {
            soundService.playClick();
            onToggleSound();
          }}
          className="p-2 rounded-xl bg-slate-850/80 hover:bg-slate-800 border border-slate-750 text-slate-400 hover:text-white transition-all cursor-pointer"
          title={profile.soundEnabled ? 'Silenciar efectes de so' : 'Activar efectes de so'}
        >
          {profile.soundEnabled ? (
            <Volume2 className="w-4 h-4 text-sky-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-500" />
          )}
        </button>
      </div>
    </header>
  );
};
