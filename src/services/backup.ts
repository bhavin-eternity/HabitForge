import { db } from "../db/schema";
import { createId } from "../lib/utils";
import type { Achievement, AppSettings, BackupBundle, DailyLog, Habit, MoodEntry } from "../types/models";

export function createDefaultSettings(): AppSettings {
  return {
    id: "app",
    theme: "system",
    notificationsEnabled: false,
    weekStartsOn: 1,
    privacyMode: false,
    socialLinks: {
      telegram: import.meta.env.VITE_TELEGRAM_CHANNEL_URL?.trim() ?? "",
      github: import.meta.env.VITE_GITHUB_REPO_URL?.trim() ?? "",
      x: import.meta.env.VITE_X_PROFILE_URL?.trim() ?? ""
    }
  };
}

export async function ensureDefaultSettings() {
  const existing = await db.settings.get("app");
  const defaults = createDefaultSettings();

  if (!existing) {
    await db.settings.put(defaults);
    return defaults;
  }

  const merged = {
    ...existing,
    socialLinks: {
      telegram: defaults.socialLinks.telegram || existing.socialLinks.telegram,
      github: defaults.socialLinks.github || existing.socialLinks.github,
      x: defaults.socialLinks.x || existing.socialLinks.x
    }
  };

  if (JSON.stringify(merged.socialLinks) !== JSON.stringify(existing.socialLinks)) {
    await db.settings.put(merged);
    return merged;
  }

  return existing;
}

export async function createBackupBundle(): Promise<BackupBundle> {
  const settings = (await ensureDefaultSettings()) ?? createDefaultSettings();
  const [habits, dailyLogs, moods, achievements] = await Promise.all([
    db.habits.toArray(),
    db.dailyLogs.toArray(),
    db.moods.toArray(),
    db.achievements.toArray()
  ]);

  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    habits,
    dailyLogs,
    moods,
    achievements,
    settings
  };
}

export function downloadBackup(bundle: BackupBundle) {
  const blob = new Blob([JSON.stringify(bundle, null, 2)], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `habitforge-backup-${bundle.exportedAt.slice(0, 10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function validateBackup(data: unknown): BackupBundle {
  if (!data || typeof data !== "object") {
    throw new Error("Backup file is invalid.");
  }

  const bundle = data as Partial<BackupBundle>;

  if (bundle.version !== 1) {
    throw new Error("Unsupported backup version.");
  }

  if (
    !Array.isArray(bundle.habits) ||
    !Array.isArray(bundle.dailyLogs) ||
    !Array.isArray(bundle.moods) ||
    !Array.isArray(bundle.achievements) ||
    !bundle.settings
  ) {
    throw new Error("Backup data is incomplete.");
  }

  return bundle as BackupBundle;
}

export async function importBackupBundle(bundle: BackupBundle) {
  validateBackup(bundle);

  await db.transaction(
    "rw",
    [db.habits, db.dailyLogs, db.moods, db.achievements, db.settings],
    async () => {
      await Promise.all([
        db.habits.clear(),
        db.dailyLogs.clear(),
        db.moods.clear(),
        db.achievements.clear(),
        db.settings.clear()
      ]);

      await Promise.all([
        db.habits.bulkPut(bundle.habits.map(normalizeHabit)),
        db.dailyLogs.bulkPut(bundle.dailyLogs.map(normalizeDailyLog)),
        db.moods.bulkPut(bundle.moods.map(normalizeMood)),
        db.achievements.bulkPut(bundle.achievements.map(normalizeAchievement)),
        db.settings.put(normalizeSettings(bundle.settings))
      ]);
    }
  );
}

export async function resetAllData() {
  await db.transaction(
    "rw",
    [db.habits, db.dailyLogs, db.moods, db.achievements, db.settings],
    async () => {
      await Promise.all([
        db.habits.clear(),
        db.dailyLogs.clear(),
        db.moods.clear(),
        db.achievements.clear(),
        db.settings.clear()
      ]);
      await db.settings.put(createDefaultSettings());
    }
  );
}

function normalizeHabit(habit: Habit): Habit {
  return {
    ...habit,
    id: habit.id || createId("habit"),
    archived: Boolean(habit.archived)
  };
}

function normalizeDailyLog(log: DailyLog): DailyLog {
  return {
    ...log,
    id: log.id || createId("log"),
    notes: log.notes ?? ""
  };
}

function normalizeMood(mood: MoodEntry): MoodEntry {
  return {
    ...mood,
    id: mood.id || createId("mood"),
    note: mood.note ?? ""
  };
}

function normalizeAchievement(achievement: Achievement): Achievement {
  return {
    ...achievement,
    id: achievement.id || createId("achievement")
  };
}

function normalizeSettings(settings: AppSettings): AppSettings {
  return {
    ...createDefaultSettings(),
    ...settings,
    id: "app",
    socialLinks: {
      ...createDefaultSettings().socialLinks,
      ...settings.socialLinks
    }
  };
}
