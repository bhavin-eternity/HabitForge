import { beforeEach, describe, expect, it } from "vitest";
import { db } from "./schema";
import { ensureDefaultSettings } from "../services/backup";

describe("dexie schema", () => {
  beforeEach(async () => {
    await Promise.all([
      db.habits.clear(),
      db.dailyLogs.clear(),
      db.moods.clear(),
      db.achievements.clear(),
      db.settings.clear()
    ]);
  });

  it("creates default settings when none exist", async () => {
    const settings = await ensureDefaultSettings();
    expect(settings.id).toBe("app");
    expect(settings.theme).toBe("system");
  });

  it("persists and reads habits", async () => {
    await db.habits.add({
      id: "habit_test",
      name: "Drink water",
      description: "Hydrate daily",
      emoji: "💧",
      color: "#0ea5e9",
      difficulty: "easy",
      createdAt: "2026-07-16T00:00:00.000Z",
      archived: false
    });

    const habits = await db.habits.toArray();
    expect(habits).toHaveLength(1);
    expect(habits[0]?.name).toBe("Drink water");
  });
});
