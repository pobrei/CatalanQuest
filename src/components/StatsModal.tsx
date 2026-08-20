import React from 'react';
import { Flame, Award, CheckCircle2, Sparkles, TrendingUp } from 'lucide-react';
import { UserProfile, LessonProgress, MistakeEntry } from '../types/user';
import { CEFRLevel } from '../types/curriculum';
import { catalanCurriculum } from '../data/catalanCurriculum';
import { ProgressBar } from './common/ProgressBar';

interface StatsModalProps {
  profile: UserProfile;
  lessonProgress: LessonProgress[];
  mistakes: MistakeEntry[];
}

export const StatsModal: React.FC<StatsModalProps> = ({
  profile,
  lessonProgress,
  mistakes,
}) => {
  const levels: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  const completedLessonsCount = lessonProgress.filter((p) => p.completed).length;
  const resolvedMistakesCount = mistakes.filter((m) => m.resolved).length;

  const getLevelProgress = (lvl: CEFRLevel) => {
    const levelUnits = catalanCurriculum[lvl].units;
    let totalLessonsInLevel = 0;
    levelUnits.forEach((u) => {
      totalLessonsInLevel += u.lessons.length;
    });

    const completedInLevel = lessonProgress.filter(
      (p) => p.levelId === lvl && p.completed
    ).length;

    const percent = totalLessonsInLevel > 0 ? Math.round((completedInLevel / totalLessonsInLevel) * 100) : 0;

    return {
      completed: completedInLevel,
      total: totalLessonsInLevel,
      percent,
    };
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-8 space-y-8 pb-20 select-none">
      {/* Header Banner */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-sky-950/50 via-slate-900 to-indigo-950/40 border border-sky-500/30 shadow-xl flex items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-sky-500/20 text-sky-400 border border-sky-500/30">
              Estadístiques
            </span>
            <span className="text-xs text-slate-400 font-semibold">Perfil Lingüístic</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            El teu camí cap a la fluïdesa
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
            Totes les dades d'aprenentatge, XP i lliçons superades sincronitzades de forma local i segura.
          </p>
        </div>

        <div className="p-4 rounded-3xl bg-slate-850 border border-slate-700 hidden sm:flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-bold uppercase">Nivell Actiu</div>
            <div className="text-xl font-black text-white font-mono">{profile.activeLevel}</div>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-slate-850 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase">XP Totals</span>
            <Award className="w-5 h-5 text-sky-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-mono">
            {profile.totalXp}
          </div>
          <span className="text-[11px] text-sky-400 font-semibold mt-1 block">Punts d'experiència</span>
        </div>

        <div className="p-5 rounded-3xl bg-slate-850 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase">Ratxa</span>
            <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-mono">
            {profile.streakDays}
          </div>
          <span className="text-[11px] text-orange-400 font-semibold mt-1 block">Dies consecutius</span>
        </div>

        <div className="p-5 rounded-3xl bg-slate-850 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase">Lliçons</span>
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-mono">
            {completedLessonsCount}
          </div>
          <span className="text-[11px] text-emerald-400 font-semibold mt-1 block">Unitats completades</span>
        </div>

        <div className="p-5 rounded-3xl bg-slate-850 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase">Errors Resolts</span>
            <Sparkles className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-mono">
            {resolvedMistakesCount}
          </div>
          <span className="text-[11px] text-amber-400 font-semibold mt-1 block">Conceptes dominats</span>
        </div>
      </div>

      {/* CEFR Level Breakdown */}
      <div className="bg-slate-850 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg sm:text-xl font-black text-white">
              Domini del Marc Europeu (CEFR A1 - C2)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Progrés detallat per nivells d'aprenentatge
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {levels.map((lvl) => {
            const data = catalanCurriculum[lvl];
            const stats = getLevelProgress(lvl);

            return (
              <div
                key={lvl}
                className="p-4 rounded-2xl bg-slate-900 border border-slate-800/80 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-slate-800 text-amber-300 font-mono font-black text-xs flex items-center justify-center border border-slate-700">
                      {lvl}
                    </span>
                    <div>
                      <span className="font-bold text-white text-sm block">
                        {data.levelInfo.name} ({lvl})
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {data.levelInfo.subtitle}
                      </span>
                    </div>
                  </div>

                  <div className="text-right font-mono text-xs">
                    <span className="font-bold text-sky-400">{stats.percent}%</span>
                    <span className="text-slate-500 block text-[10px]">
                      {stats.completed}/{stats.total} lliçons
                    </span>
                  </div>
                </div>

                <ProgressBar progress={stats.percent} color="cerulean" height="sm" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
