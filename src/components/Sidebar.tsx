import React from 'react';
import { motion } from 'framer-motion';
import {
  Map,
  BookOpen,
  AlertOctagon,
  BarChart3,
  Settings,
  ShieldCheck,
  Sparkles,
  Award,
  Infinity,
  BookMarked,
  Compass,
  Search,
  BookA,
} from 'lucide-react';
import { UserProfile } from '../types/user';
import { soundService } from '../services/soundService';

export type ActiveTab =
  | 'map'
  | 'workout'
  | 'immersion'
  | 'dialects'
  | 'dictionary'
  | 'handbook'
  | 'mistakes'
  | 'theory'
  | 'stats'
  | 'settings';

interface SidebarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  unresolvedMistakesCount: number;
  profile: UserProfile;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  unresolvedMistakesCount,
  profile,
}) => {
  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    {
      id: 'map',
      label: 'Mapa del Curs (48u)',
      icon: <Map className="w-4 h-4" />,
    },
    {
      id: 'workout',
      label: 'Entrenament Infinit',
      icon: <Infinity className="w-4 h-4 text-amber-400" />,
    },
    {
      id: 'immersion',
      label: 'Biblioteca de Lectura',
      icon: <BookOpen className="w-4 h-4 text-emerald-400" />,
    },
    {
      id: 'dialects',
      label: 'Variació Dialectal',
      icon: <Compass className="w-4 h-4 text-orange-400" />,
    },
    {
      id: 'dictionary',
      label: 'Diccionari General',
      icon: <Search className="w-4 h-4 text-sky-400" />,
    },
    {
      id: 'handbook',
      label: 'Manual & Taules',
      icon: <BookMarked className="w-4 h-4 text-indigo-400" />,
    },
    {
      id: 'mistakes',
      label: 'Llibreta d\'Errors',
      icon: <AlertOctagon className="w-4 h-4" />,
      badge: unresolvedMistakesCount,
    },
    {
      id: 'theory',
      label: 'Teoria Gramatical',
      icon: <BookA className="w-4 h-4" />,
    },
    {
      id: 'stats',
      label: 'Estadístiques',
      icon: <BarChart3 className="w-4 h-4" />,
    },
    {
      id: 'settings',
      label: 'Configuració',
      icon: <Settings className="w-4 h-4" />,
    },
  ];

  return (
    <aside className="w-64 h-full bg-slate-900/80 backdrop-blur-xl border-r border-slate-800/60 flex flex-col justify-between flex-shrink-0 select-none z-20 overflow-y-auto">
      {/* Brand Header */}
      <div>
        <div className="p-5 border-b border-slate-800/60 flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-terracotta-600 via-catalanGold-500 to-cerulean-600 p-0.5 shadow-lg flex items-center justify-center flex-shrink-0">
            <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-catalanGold-400" />
            </div>
          </div>
          <div>
            <h1 className="font-black text-lg text-white tracking-tight leading-tight">
              Catalan<span className="text-catalanGold-400">Quest</span>
            </h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[11px] font-semibold text-slate-400">48 Unitats A1-C2</span>
            </div>
          </div>
        </div>

        {/* Navigation List with Framer Motion Spring Indicator */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  soundService.playClick();
                  onSelectTab(item.id);
                }}
                className={`relative w-full flex items-center justify-between px-3.5 py-2 rounded-2xl font-bold text-xs transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                {/* Active Indicator Spring Background */}
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active-indicator"
                    className="absolute inset-0 bg-gradient-to-r from-cerulean-600/30 to-slate-800/80 border border-sky-500/40 rounded-2xl shadow-inner z-0"
                    transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                  />
                )}

                <div className="relative z-10 flex items-center gap-3">
                  <span className={isActive ? 'text-sky-400' : 'text-slate-400'}>{item.icon}</span>
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && item.badge > 0 && (
                  <span className="relative z-10 px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-500 text-white shadow-sm font-mono">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Status Card */}
      <div className="p-3.5 m-3.5 rounded-2xl bg-slate-850/80 border border-slate-800/80 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white font-black text-sm shadow-md flex-shrink-0">
          <Award className="w-4 h-4 text-amber-300" />
        </div>
        <div className="min-w-0">
          <div className="font-bold text-xs text-white truncate">{profile.name}</div>
          <div className="text-[11px] text-sky-400 font-semibold font-mono">
            {profile.totalXp} XP totals
          </div>
        </div>
      </div>
    </aside>
  );
};
