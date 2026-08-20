import { CEFRLevel, Question } from './curriculum';

export interface UserProfile {
  id: string; // usually 'default_user'
  name: string;
  avatarIcon: string;
  totalXp: number;
  gems: number;
  hearts: number; // 0 to 5
  maxHearts: number;
  lastHeartLostTime: number | null; // Timestamp (ms)
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  activeLevel: CEFRLevel;
  unlockedLevels: CEFRLevel[];
  createdAt: number;
  soundEnabled: boolean;
  audioSpeechRate: number; // 0.75 to 1.0
  catalanVoiceNoticeDismissed: boolean;
}

export interface LessonProgress {
  id: string; // composite `${userId}_${lessonId}`
  lessonId: string;
  unitId: string;
  levelId: CEFRLevel;
  completed: boolean;
  score: number; // 0-100
  stars: number; // 1, 2, or 3
  bestXpEarned: number;
  attempts: number;
  completedAt: number;
}

export interface MistakeEntry {
  id: string; // generated unique id
  questionId: string;
  lessonId: string;
  levelId: CEFRLevel;
  unitTitle: string;
  lessonTitle: string;
  question: Question;
  userWrongAnswer: string;
  correctAnswer: string;
  explanation: string;
  timestamp: number;
  resolved: boolean;
  reviewCount: number;
}

export interface AppSettings {
  soundEffects: boolean;
  speechSynthesis: boolean;
  speechRate: number;
  autoPlayAudio: boolean;
  theme: 'dark' | 'light';
}

export interface ExportDataPackage {
  version: string;
  exportedAt: string;
  profile: UserProfile;
  lessonProgress: LessonProgress[];
  mistakes: MistakeEntry[];
}
