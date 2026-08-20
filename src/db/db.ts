import Dexie, { type Table } from 'dexie';
import { UserProfile, LessonProgress, MistakeEntry } from '../types/user';
import { CEFRLevel, Question } from '../types/curriculum';

export const HEART_REGEN_TIME_MS = 15 * 60 * 1000; // 15 minutes per heart
export const MAX_HEARTS = 5;

export class CatalanQuestDB extends Dexie {
  profile!: Table<UserProfile, string>;
  lessonProgress!: Table<LessonProgress, string>;
  mistakes!: Table<MistakeEntry, string>;

  constructor() {
    super('CatalanQuestDB');
    this.version(1).stores({
      profile: 'id',
      lessonProgress: 'id, lessonId, unitId, levelId, completed',
      mistakes: 'id, questionId, lessonId, levelId, resolved, timestamp',
    });
  }
}

export const db = new CatalanQuestDB();

export const DEFAULT_PROFILE: UserProfile = {
  id: 'default_user',
  name: 'Aventurer del Català',
  avatarIcon: 'dragon',
  totalXp: 0,
  gems: 100,
  hearts: MAX_HEARTS,
  maxHearts: MAX_HEARTS,
  lastHeartLostTime: null,
  streakDays: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  activeLevel: 'A1',
  unlockedLevels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
  createdAt: Date.now(),
  soundEnabled: true,
  audioSpeechRate: 0.9,
  catalanVoiceNoticeDismissed: false,
};

/**
 * Initializes the default user profile in IndexedDB if not present
 */
export async function initializeDatabase(): Promise<UserProfile> {
  const existing = await db.profile.get(DEFAULT_PROFILE.id);
  if (!existing) {
    await db.profile.put(DEFAULT_PROFILE);
    return DEFAULT_PROFILE;
  }

  // Calculate passive heart regen
  const updated = calculateRegeneratedHearts(existing);
  if (updated.hearts !== existing.hearts || updated.lastHeartLostTime !== existing.lastHeartLostTime) {
    await db.profile.put(updated);
    return updated;
  }
  return existing;
}

/**
 * Calculates heart regeneration based on elapsed time since last lost heart
 */
export function calculateRegeneratedHearts(profile: UserProfile): UserProfile {
  if (profile.hearts >= MAX_HEARTS) {
    return { ...profile, hearts: MAX_HEARTS, lastHeartLostTime: null };
  }

  if (!profile.lastHeartLostTime) {
    return profile;
  }

  const now = Date.now();
  const elapsed = now - profile.lastHeartLostTime;
  const heartsToAdd = Math.floor(elapsed / HEART_REGEN_TIME_MS);

  if (heartsToAdd > 0) {
    const newHearts = Math.min(MAX_HEARTS, profile.hearts + heartsToAdd);
    const newLastLostTime =
      newHearts >= MAX_HEARTS
        ? null
        : profile.lastHeartLostTime + heartsToAdd * HEART_REGEN_TIME_MS;

    return {
      ...profile,
      hearts: newHearts,
      lastHeartLostTime: newLastLostTime,
    };
  }

  return profile;
}

/**
 * Updates streak if learning happened today / yesterday
 */
export function calculateStreakUpdate(profile: UserProfile): { streakDays: number; lastActiveDate: string } {
  const today = new Date().toISOString().split('T')[0];
  const lastActive = profile.lastActiveDate;

  if (lastActive === today) {
    return { streakDays: profile.streakDays, lastActiveDate: today };
  }

  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = yesterdayDate.toISOString().split('T')[0];

  if (lastActive === yesterday) {
    // Continued consecutive streak
    return { streakDays: profile.streakDays + 1, lastActiveDate: today };
  } else {
    // Reset streak if more than a day passed
    return { streakDays: 1, lastActiveDate: today };
  }
}

/**
 * Deduct a heart when making a mistake
 */
export async function deductHeart(): Promise<UserProfile> {
  const profile = (await db.profile.get(DEFAULT_PROFILE.id)) || DEFAULT_PROFILE;
  const currentCalculated = calculateRegeneratedHearts(profile);

  if (currentCalculated.hearts > 0) {
    const newHearts = currentCalculated.hearts - 1;
    const now = Date.now();
    const updated: UserProfile = {
      ...currentCalculated,
      hearts: newHearts,
      lastHeartLostTime: currentCalculated.lastHeartLostTime || now,
    };
    await db.profile.put(updated);
    return updated;
  }

  return currentCalculated;
}

/**
 * Fully refill hearts
 */
export async function refillHearts(): Promise<UserProfile> {
  const profile = (await db.profile.get(DEFAULT_PROFILE.id)) || DEFAULT_PROFILE;
  const updated: UserProfile = {
    ...profile,
    hearts: MAX_HEARTS,
    lastHeartLostTime: null,
  };
  await db.profile.put(updated);
  return updated;
}

/**
 * Record a mistake into the Mistakes Notebook ("Llibreta d'Errors")
 */
export async function recordMistake(
  question: Question,
  levelId: CEFRLevel,
  lessonId: string,
  lessonTitle: string,
  unitTitle: string,
  userWrongAnswer: string,
  correctAnswer: string,
  explanation: string
): Promise<void> {
  const id = `mistake_${question.id}_${Date.now()}`;
  const mistake: MistakeEntry = {
    id,
    questionId: question.id,
    lessonId,
    levelId,
    unitTitle,
    lessonTitle,
    question,
    userWrongAnswer,
    correctAnswer,
    explanation,
    timestamp: Date.now(),
    resolved: false,
    reviewCount: 0,
  };
  await db.mistakes.put(mistake);
}

/**
 * Mark a mistake as resolved after successful retry in Mistakes Notebook
 */
export async function markMistakeResolved(mistakeId: string): Promise<void> {
  const mistake = await db.mistakes.get(mistakeId);
  if (mistake) {
    await db.mistakes.put({
      ...mistake,
      resolved: true,
      reviewCount: mistake.reviewCount + 1,
    });
  }
}

/**
 * Record successful completion of a lesson
 */
export async function recordLessonCompletion(
  lessonId: string,
  unitId: string,
  levelId: CEFRLevel,
  score: number,
  stars: number,
  xpEarned: number,
  gemsEarned: number
): Promise<void> {
  const profile = (await db.profile.get(DEFAULT_PROFILE.id)) || DEFAULT_PROFILE;
  const streakInfo = calculateStreakUpdate(profile);

  // Update profile XP, gems, and streak
  const updatedProfile: UserProfile = {
    ...profile,
    totalXp: profile.totalXp + xpEarned,
    gems: profile.gems + gemsEarned,
    streakDays: streakInfo.streakDays,
    lastActiveDate: streakInfo.lastActiveDate,
  };
  await db.profile.put(updatedProfile);

  // Save lesson progress
  const progressId = `${profile.id}_${lessonId}`;
  const existing = await db.lessonProgress.get(progressId);

  const updatedProgress: LessonProgress = {
    id: progressId,
    lessonId,
    unitId,
    levelId,
    completed: true,
    score: Math.max(score, existing?.score || 0),
    stars: Math.max(stars, existing?.stars || 0),
    bestXpEarned: Math.max(xpEarned, existing?.bestXpEarned || 0),
    attempts: (existing?.attempts || 0) + 1,
    completedAt: Date.now(),
  };
  await db.lessonProgress.put(updatedProgress);
}

/**
 * Set active CEFR level
 */
export async function setActiveLevel(levelId: CEFRLevel): Promise<void> {
  const profile = (await db.profile.get(DEFAULT_PROFILE.id)) || DEFAULT_PROFILE;
  await db.profile.put({ ...profile, activeLevel: levelId });
}
