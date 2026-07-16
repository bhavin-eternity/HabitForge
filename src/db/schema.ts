import Dexie, { type Table } from "dexie";
import type {
  Achievement,
  AppSettings,
  DailyLog,
  Habit,
  MoodEntry
} from "../types/models";

export class HabitForgeDB extends Dexie {
  habits!: Table<Habit, string>;
  dailyLogs!: Table<DailyLog, string>;
  moods!: Table<MoodEntry, string>;
  achievements!: Table<Achievement, string>;
  settings!: Table<AppSettings, string>;

  constructor() {
    super("habitforge");

    this.version(1).stores({
      habits: "id, archived, createdAt",
      dailyLogs: "id, habitId, date, [habitId+date]",
      moods: "id, date",
      achievements: "id, unlockedAt",
      settings: "id"
    });
  }
}

export const db = new HabitForgeDB();
