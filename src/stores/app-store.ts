import { create } from "zustand";
import { db } from "../db/schema";
import { todayKey } from "../lib/date";
import { triggerHaptic } from "../lib/telegram";
import { applyTheme } from "../lib/theme";
import { createId } from "../lib/utils";
import {
  createBackupBundle,
  downloadBackup,
  ensureDefaultSettings,
  importBackupBundle,
  resetAllData
} from "../services/backup";
import { deriveAchievements } from "../services/achievements";
import { calculateTotalXp, getLevelSummary } from "../services/xp";
import type {
  Achievement,
  AppSettings,
  BackupBundle,
  DailyLog,
  Difficulty,
  Habit,
  MoodEntry
} from "../types/models";

type LoadStatus = "idle" | "loading" | "ready" | "error";

export interface HabitInput {
  name: string;
  description: string;
  emoji: string;
  color: string;
  difficulty: Difficulty;
}

interface AppState {
  status: LoadStatus;
  error: string | null;
  habits: Habit[];
  logs: DailyLog[];
  moods: MoodEntry[];
  achievements: Achievement[];
  settings: AppSettings | null;
  activeDate: string;
  celebration: boolean;
  lastUnlockedAchievement: Achievement | null;
  loadApp: () => Promise<void>;
  createHabit: (input: HabitInput) => Promise<void>;
  updateHabit: (id: string, input: HabitInput) => Promise<void>;
  deleteHabit: (id: string) => Promise<void>;
  archiveHabit: (id: string) => Promise<void>;
  restoreHabit: (id: string) => Promise<void>;
  duplicateHabit: (id: string) => Promise<void>;
  toggleHabit: (habitId: string, date?: string) => Promise<void>;
  saveMood: (mood: MoodEntry["mood"], note: string, date?: string) => Promise<void>;
  setSettings: (patch: Partial<AppSettings>) => Promise<void>;
  setActiveDate: (date: string) => void;
  exportBackup: () => Promise<void>;
  importBackup: (bundle: BackupBundle) => Promise<void>;
  resetData: () => Promise<void>;
  dismissCelebration: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  status: "idle",
  error: null,
  habits: [],
  logs: [],
  moods: [],
  achievements: [],
  settings: null,
  activeDate: todayKey(),
  celebration: false,
  lastUnlockedAchievement: null,
  async loadApp() {
    if (get().status === "loading") {
      return;
    }

    set({ status: "loading", error: null });

    try {
      const settings = await ensureDefaultSettings();
      applyTheme(settings.theme);
      const snapshot = await readSnapshot();
      set({
        ...snapshot,
        settings,
        status: "ready",
        error: null
      });
      await syncAchievements(set, get);
    } catch (error) {
      set({
        status: "error",
        error: error instanceof Error ? error.message : "Failed to load local data."
      });
    }
  },
  async createHabit(input) {
    await db.habits.add({
      id: createId("habit"),
      createdAt: new Date().toISOString(),
      archived: false,
      ...input
    });
    await refreshState(set, get);
  },
  async updateHabit(id, input) {
    await db.habits.update(id, input);
    await refreshState(set, get);
  },
  async deleteHabit(id) {
    await db.transaction("rw", [db.habits, db.dailyLogs], async () => {
      await db.habits.delete(id);
      const relatedLogs = await db.dailyLogs.where("habitId").equals(id).primaryKeys();
      await db.dailyLogs.bulkDelete(relatedLogs as string[]);
    });
    await refreshState(set, get);
  },
  async archiveHabit(id) {
    await db.habits.update(id, { archived: true });
    await refreshState(set, get);
  },
  async restoreHabit(id) {
    await db.habits.update(id, { archived: false });
    await refreshState(set, get);
  },
  async duplicateHabit(id) {
    const habit = await db.habits.get(id);

    if (!habit) {
      return;
    }

    await db.habits.add({
      ...habit,
      id: createId("habit"),
      name: `${habit.name} Copy`,
      createdAt: new Date().toISOString()
    });
    await refreshState(set, get);
  },
  async toggleHabit(habitId, date = todayKey()) {
    const existing = await db.dailyLogs.where("[habitId+date]").equals([habitId, date]).first();
    const completed = !(existing?.completed ?? false);

    await db.dailyLogs.put({
      id: existing?.id ?? createId("log"),
      habitId,
      date,
      completed,
      notes: existing?.notes ?? ""
    });

    triggerHaptic(completed ? "light" : "medium");
    await refreshState(set, get);
  },
  async saveMood(mood, note, date = todayKey()) {
    const existing = await db.moods.where("date").equals(date).first();
    await db.moods.put({
      id: existing?.id ?? createId("mood"),
      date,
      mood,
      note
    });
    await refreshState(set, get, false);
  },
  async setSettings(patch) {
    const current = get().settings ?? (await ensureDefaultSettings());
    const next = {
      ...current,
      ...patch,
      socialLinks: {
        ...current.socialLinks,
        ...patch.socialLinks
      }
    };

    await db.settings.put(next);
    applyTheme(next.theme);
    set({ settings: next });
  },
  setActiveDate(date) {
    set({ activeDate: date });
  },
  async exportBackup() {
    const bundle = await createBackupBundle();
    downloadBackup(bundle);
  },
  async importBackup(bundle) {
    await importBackupBundle(bundle);
    await refreshState(set, get);
  },
  async resetData() {
    await resetAllData();
    await refreshState(set, get, false);
  },
  dismissCelebration() {
    set({ celebration: false, lastUnlockedAchievement: null });
  }
}));

async function readSnapshot() {
  const [habits, logs, moods, achievements, settings] = await Promise.all([
    db.habits.toArray(),
    db.dailyLogs.toArray(),
    db.moods.toArray(),
    db.achievements.toArray(),
    ensureDefaultSettings()
  ]);

  return {
    habits: habits.sort((left, right) => left.createdAt.localeCompare(right.createdAt)),
    logs,
    moods,
    achievements: achievements.sort((left, right) =>
      right.unlockedAt.localeCompare(left.unlockedAt)
    ),
    settings
  };
}

async function refreshState(
  set: (partial: Partial<AppState>) => void,
  get: () => AppState,
  allowCelebration = true
) {
  const snapshot = await readSnapshot();
  set(snapshot);
  await syncAchievements(set, get, allowCelebration);
}

async function syncAchievements(
  set: (partial: Partial<AppState>) => void,
  get: () => AppState,
  allowCelebration = true
) {
  const state = get();
  const newAchievements = deriveAchievements(state.habits, state.logs, state.achievements);
  const previousLevel = getLevelSummary(calculateTotalXp(state.habits, state.logs)).level;

  if (newAchievements.length) {
    await db.achievements.bulkPut(newAchievements);
  }

  const snapshot = await readSnapshot();
  const nextLevel = getLevelSummary(calculateTotalXp(snapshot.habits, snapshot.logs)).level;
  const leveledUp = nextLevel > previousLevel;

  set({
    ...snapshot,
    celebration: allowCelebration ? newAchievements.length > 0 || leveledUp : false,
    lastUnlockedAchievement: newAchievements.at(0) ?? null
  });
}
