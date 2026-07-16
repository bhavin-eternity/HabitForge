export type Difficulty = "easy" | "medium" | "hard" | "legendary";
export type ThemeMode = "light" | "dark" | "system";
export type MoodValue = "great" | "good" | "okay" | "bad" | "terrible";

export interface Habit {
  id: string;
  name: string;
  description: string;
  emoji: string;
  color: string;
  difficulty: Difficulty;
  createdAt: string;
  archived: boolean;
}

export interface DailyLog {
  id: string;
  habitId: string;
  date: string;
  completed: boolean;
  notes: string;
}

export interface MoodEntry {
  id: string;
  date: string;
  mood: MoodValue;
  note: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlockedAt: string;
}

export interface SocialLinks {
  telegram: string;
  github: string;
  x: string;
}

export interface AppSettings {
  id: "app";
  theme: ThemeMode;
  notificationsEnabled: boolean;
  weekStartsOn: 0 | 1;
  privacyMode: boolean;
  socialLinks: SocialLinks;
}

export interface BackupBundle {
  version: 1;
  exportedAt: string;
  habits: Habit[];
  dailyLogs: DailyLog[];
  moods: MoodEntry[];
  achievements: Achievement[];
  settings: AppSettings;
}

export interface LevelSummary {
  totalXp: number;
  level: number;
  currentLevelFloorXp: number;
  nextLevelXp: number;
  xpToNextLevel: number;
  progress: number;
}

export interface HabitPerformance {
  habitId: string;
  currentStreak: number;
  longestStreak: number;
  totalCompletions: number;
  missedDays: number;
  completionRate: number;
}

export interface DashboardStats {
  todayCompleted: number;
  todayTotal: number;
  completionPercentage: number;
  bestStreak: number;
  totalHabits: number;
  totalCompletions: number;
  averageCompletion: number;
  daysActive: number;
  totalXp: number;
  currentLevel: number;
}
