import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, BookOpen, Star, CheckCircle, Play, Award, Compass, Zap, Flame, Crown } from 'lucide-react';
import { CEFRLevel, Lesson } from '../types/curriculum';
import { LessonProgress, UserProfile } from '../types/user';
import { catalanCurriculum } from '../data/catalanCurriculum';
import { ProgressBar } from './common/ProgressBar';
import { VoiceHelperBanner } from './common/VoiceHelperBanner';

interface LevelMapProps {
  activeLevel: CEFRLevel;
  progressList: LessonProgress[];
  profile: UserProfile;
  onSelectLesson: (lesson: Lesson, unitTitle: string) => void;
  onOpenTheory: (lesson: Lesson) => void;
  onOpenLevelSelector: () => void;
}

export const LevelMap: React.FC<LevelMapProps> = ({
  activeLevel,
  progressList,
  onSelectLesson,
  onOpenTheory,
  onOpenLevelSelector,
}) => {
  const currentLevelData = catalanCurriculum[activeLevel];

  const getUnitIcon = (iconName: string) => {
    switch (iconName) {
      case 'sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'zap':
        return <Zap className="w-5 h-5" />;
      case 'history':
      case 'compass':
        return <Compass className="w-5 h-5" />;
      case 'flame':
        return <Flame className="w-5 h-5" />;
      case 'crown':
        return <Crown className="w-5 h-5" />;
      default:
        return <BookOpen className="w-5 h-5" />;
    }
  };

  const getLessonProgress = (lessonId: string): LessonProgress | undefined => {
    return progressList.find((p) => p.lessonId === lessonId);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-8 space-y-8 pb-20 select-none">
      {/* Voice notice if macOS has no Catalan voice */}
      <VoiceHelperBanner />

      {/* Level Banner Header */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border border-slate-800 shadow-2xl relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div
          className="absolute -right-12 -top-12 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ backgroundColor: currentLevelData.levelInfo.themeColor }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-sky-500/20 text-sky-400 border border-sky-500/30">
              Nivell {activeLevel}
            </span>
            <span className="text-xs text-slate-400 font-semibold">
              {currentLevelData.levelInfo.nativeTitle}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            {currentLevelData.levelInfo.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl leading-relaxed">
            {currentLevelData.levelInfo.description}
          </p>
        </div>

        <button
          onClick={onOpenLevelSelector}
          className="relative z-10 px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-750 text-sky-300 font-bold text-xs sm:text-sm border border-slate-700 hover:border-sky-500 transition-all flex items-center gap-2 cursor-pointer shadow-md"
        >
          <Award className="w-4 h-4 text-amber-400" />
          Canviar Nivell
        </button>
      </div>

      {/* Units & Lessons Timeline */}
      <div className="space-y-10">
        {currentLevelData.units.map((unit) => {
          const unitCompletedCount = unit.lessons.filter(
            (l) => getLessonProgress(l.id)?.completed
          ).length;
          const unitProgressPercent = Math.round(
            (unitCompletedCount / unit.lessons.length) * 100
          );

          return (
            <div
              key={unit.id}
              className="bg-slate-900/90 rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-xl relative"
            >
              {/* Unit Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-gradient-to-tr from-sky-600 to-indigo-600 text-white shadow-md flex-shrink-0 mt-0.5">
                    {getUnitIcon(unit.iconName)}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-white">
                      {unit.nativeTitle}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">{unit.description}</p>
                  </div>
                </div>

                <div className="min-w-[140px]">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-1.5">
                    <span>Progrés</span>
                    <span className="font-mono text-sky-400">
                      {unitCompletedCount}/{unit.lessons.length}
                    </span>
                  </div>
                  <ProgressBar progress={unitProgressPercent} color="cerulean" height="sm" />
                </div>
              </div>

              {/* Lessons Grid / Path */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
                {unit.lessons.map((lesson) => {
                  const progress = getLessonProgress(lesson.id);
                  const isCompleted = !!progress?.completed;
                  const stars = progress?.stars || 0;

                  return (
                    <motion.div
                      key={lesson.id}
                      whileHover={{ scale: 1.02 }}
                      className={`p-5 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                        isCompleted
                          ? 'bg-slate-850/90 border-emerald-500/40 hover:border-emerald-500 shadow-md'
                          : 'bg-slate-850/90 border-slate-700 hover:border-sky-500 shadow-md'
                      }`}
                    >
                      <div>
                        {/* Top Lesson Tags */}
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                            Lliçó {lesson.order}
                          </span>

                          {isCompleted && (
                            <div className="flex items-center gap-1">
                              {[1, 2, 3].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-3.5 h-3.5 ${
                                    s <= stars
                                      ? 'text-amber-400 fill-amber-400'
                                      : 'text-slate-600'
                                  }`}
                                />
                              ))}
                            </div>
                          )}
                        </div>

                        <h4 className="font-black text-white text-base leading-snug">
                          {lesson.title}
                        </h4>
                        <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                          {lesson.description}
                        </p>
                      </div>

                      {/* Lesson Actions */}
                      <div className="flex items-center justify-between gap-2 mt-5 pt-3 border-t border-slate-800">
                        <button
                          onClick={() => onOpenTheory(lesson)}
                          className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-400 hover:text-sky-300 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          Teoria
                        </button>

                        <button
                          onClick={() => onSelectLesson(lesson, unit.title)}
                          className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                            isCompleted
                              ? 'bg-emerald-600/20 text-emerald-300 hover:bg-emerald-600/30 border border-emerald-500/40'
                              : 'bg-cerulean-600 text-white hover:bg-cerulean-500 shadow-tactile-cerulean'
                          }`}
                        >
                          {isCompleted ? (
                            <>
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                              Repassar
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5 fill-white" />
                              Començar
                            </>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
