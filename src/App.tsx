import React, { useState, useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, initializeDatabase, DEFAULT_PROFILE, refillHearts, calculateRegeneratedHearts } from './db/db';
import { UserProfile } from './types/user';
import { CEFRLevel, Lesson, GrammarTheoryCard } from './types/curriculum';
import { catalanCurriculum } from './data/catalanCurriculum';
import { soundService } from './services/soundService';
import { speechService } from './services/speechService';

// UI Components
import { Navbar } from './components/Navbar';
import { Sidebar, ActiveTab } from './components/Sidebar';
import { LevelMap } from './components/LevelMap';
import { EndlessWorkoutView } from './components/EndlessWorkoutView';
import { ReadingHub } from './components/immersion/ReadingHub';
import { DialectHub } from './components/dialects/DialectHub';
import { DictionaryViewer } from './components/handbook/DictionaryViewer';
import { HandbookModal } from './components/handbook/HandbookModal';
import { LessonModal } from './components/LessonModal';
import { GrammarTheoryModal } from './components/GrammarTheoryModal';
import { MistakesNotebook } from './components/MistakesNotebook';
import { StatsModal } from './components/StatsModal';
import { SettingsModal } from './components/SettingsModal';
import { LevelSelector } from './components/LevelSelector';
import { HeartsRefillModal } from './components/HeartsRefillModal';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('map');
  const [activeLesson, setActiveLesson] = useState<{ lesson: Lesson; unitTitle: string } | null>(null);
  const [activeTheory, setActiveTheory] = useState<GrammarTheoryCard | null>(null);
  const [showLevelSelector, setShowLevelSelector] = useState<boolean>(false);
  const [showHeartsRefill, setShowHeartsRefill] = useState<boolean>(false);

  // Reactive queries from IndexedDB
  const profile = useLiveQuery(async () => {
    return await db.profile.get(DEFAULT_PROFILE.id);
  }, []);

  const lessonProgress = useLiveQuery(async () => {
    return await db.lessonProgress.toArray();
  }, []) || [];

  const mistakes = useLiveQuery(async () => {
    return await db.mistakes.toArray();
  }, []) || [];

  // Initialize database and sound preferences on start
  useEffect(() => {
    initializeDatabase().then((prof) => {
      if (prof) {
        soundService.setMuted(!prof.soundEnabled);
        if (prof.audioSpeechRate) {
          speechService.setRate(prof.audioSpeechRate);
        }
      }
    });

    // Passive heart regen ticker
    const timer = setInterval(async () => {
      const current = await db.profile.get(DEFAULT_PROFILE.id);
      if (current) {
        const updated = calculateRegeneratedHearts(current);
        if (updated.hearts !== current.hearts) {
          await db.profile.put(updated);
        }
      }
    }, 15000);

    return () => clearInterval(timer);
  }, []);

  const currentProfile: UserProfile = profile || DEFAULT_PROFILE;
  const unresolvedMistakesCount = mistakes.filter((m) => !m.resolved).length;

  const handleSelectLevel = async (lvl: CEFRLevel) => {
    await db.profile.put({ ...currentProfile, activeLevel: lvl });
  };

  const handleToggleSound = async () => {
    const next = !currentProfile.soundEnabled;
    soundService.setMuted(!next);
    await db.profile.put({ ...currentProfile, soundEnabled: next });
  };

  const handleStartLesson = (lesson: Lesson, unitTitle: string) => {
    setActiveLesson({ lesson, unitTitle });
  };

  const handleOpenTheory = (lesson: Lesson) => {
    setActiveTheory(lesson.grammarTheory);
  };

  const handlePracticeRefill = () => {
    const a1Lesson = catalanCurriculum.A1.units[0].lessons[0];
    setActiveLesson({
      lesson: a1Lesson,
      unitTitle: 'Sessió de Refresc de Cors',
    });
  };

  const handleLessonCompletion = async () => {
    if (currentProfile.hearts < 5) {
      await refillHearts();
      soundService.playHeartRefill();
    }
  };

  return (
    <div className="flex h-screen w-screen bg-slate-900 text-slate-100 overflow-hidden font-sans select-none">
      {/* Desktop Navigation Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        unresolvedMistakesCount={unresolvedMistakesCount}
        profile={currentProfile}
      />

      {/* Main App Content View */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-950/40">
        {/* Top Navbar */}
        <Navbar
          profile={currentProfile}
          onOpenLevelSelector={() => setShowLevelSelector(true)}
          onOpenHeartsRefill={() => setShowHeartsRefill(true)}
          onToggleSound={handleToggleSound}
        />

        {/* Dynamic Tab Body */}
        <main className="flex-1 overflow-y-auto">
          {activeTab === 'map' && (
            <LevelMap
              activeLevel={currentProfile.activeLevel}
              progressList={lessonProgress}
              profile={currentProfile}
              onSelectLesson={handleStartLesson}
              onOpenTheory={handleOpenTheory}
              onOpenLevelSelector={() => setShowLevelSelector(true)}
            />
          )}

          {activeTab === 'workout' && (
            <EndlessWorkoutView profile={currentProfile} />
          )}

          {activeTab === 'immersion' && (
            <ReadingHub />
          )}

          {activeTab === 'dialects' && (
            <DialectHub />
          )}

          {activeTab === 'dictionary' && (
            <DictionaryViewer />
          )}

          {activeTab === 'handbook' && (
            <HandbookModal />
          )}

          {activeTab === 'mistakes' && <MistakesNotebook />}

          {activeTab === 'theory' && (
            <div className="w-full max-w-5xl mx-auto p-4 sm:p-8 space-y-6 pb-20">
              <div className="p-6 rounded-3xl bg-slate-850 border border-slate-800 shadow-xl mb-6">
                <h2 className="text-2xl font-black text-white">Biblioteca Gramatical (48 Unitats)</h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Guia completa de teoria, taules de conjugació, fonètica i consells per a cada lliçó de nivells A1 a C2.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {catalanCurriculum[currentProfile.activeLevel].units.map((u) =>
                  u.lessons.map((l) => (
                    <div
                      key={l.id}
                      className="p-5 rounded-2xl bg-slate-850 border border-slate-750 hover:border-sky-500 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase text-amber-400 font-mono">
                          {currentProfile.activeLevel} · {u.title.split(':')[0]}
                        </span>
                        <h3 className="font-bold text-white text-sm mt-1">{l.grammarTheory.title}</h3>
                        <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                          {l.grammarTheory.summary}
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveTheory(l.grammarTheory)}
                        className="mt-4 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-bold text-xs transition-colors self-start cursor-pointer border border-slate-700"
                      >
                        Veure Teoria Completa
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'stats' && (
            <StatsModal
              profile={currentProfile}
              lessonProgress={lessonProgress}
              mistakes={mistakes}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsModal
              profile={currentProfile}
              onRefreshProfile={() => {}}
            />
          )}
        </main>
      </div>

      {/* Level Selector Modal */}
      {showLevelSelector && (
        <LevelSelector
          activeLevel={currentProfile.activeLevel}
          onSelectLevel={handleSelectLevel}
          onClose={() => setShowLevelSelector(false)}
        />
      )}

      {/* Grammar Theory Card Modal */}
      {activeTheory && (
        <GrammarTheoryModal
          theory={activeTheory}
          onClose={() => setActiveTheory(null)}
          onStartLesson={() => {
            const currentUnit = catalanCurriculum[currentProfile.activeLevel].units.find((u) =>
              u.lessons.some((l) => l.grammarTheory.id === activeTheory.id)
            );
            const lesson = currentUnit?.lessons.find(
              (l) => l.grammarTheory.id === activeTheory.id
            );
            if (lesson && currentUnit) {
              setActiveTheory(null);
              handleStartLesson(lesson, currentUnit.title);
            }
          }}
        />
      )}

      {/* Interactive Lesson Arena */}
      {activeLesson && (
        <LessonModal
          lesson={activeLesson.lesson}
          unitTitle={activeLesson.unitTitle}
          profile={currentProfile}
          onClose={() => setActiveLesson(null)}
          onLessonComplete={handleLessonCompletion}
          onOpenHeartsRefill={() => {
            setActiveLesson(null);
            setShowHeartsRefill(true);
          }}
        />
      )}

      {/* Hearts Refill Modal */}
      {showHeartsRefill && (
        <HeartsRefillModal
          profile={currentProfile}
          onClose={() => setShowHeartsRefill(false)}
          onRefillComplete={() => {}}
          onStartPracticeRefill={handlePracticeRefill}
        />
      )}
    </div>
  );
};
