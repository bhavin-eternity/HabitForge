import { describe, expect, it } from "vitest";
import { calculateTotalXp, getLevelSummary } from "./xp";
import type { DailyLog, Habit } from "../types/models";

const habits: Habit[] = [
  {
    id: "h1",
    name: "Read",
    description: "",
    emoji: "📚",
    color: "#f97316",
    difficulty: "easy",
    createdAt: "2026-07-01T00:00:00.000Z",
    archived: false
  },
  {
    id: "h2",
    name: "Run",
    description: "",
    emoji: "🏃",
    color: "#22c55e",
    difficulty: "hard",
    createdAt: "2026-07-01T00:00:00.000Z",
    archived: false
  }
];

const logs: DailyLog[] = [
  { id: "l1", habitId: "h1", date: "2026-07-14", completed: true, notes: "" },
  { id: "l2", habitId: "h2", date: "2026-07-14", completed: true, notes: "" },
  { id: "l3", habitId: "h2", date: "2026-07-15", completed: false, notes: "" }
];

describe("xp", () => {
  it("calculates total xp from completed logs only", () => {
    expect(calculateTotalXp(habits, logs)).toBe(60);
  });

  it("builds a level summary from total xp", () => {
    const summary = getLevelSummary(460);
    expect(summary.level).toBe(2);
    expect(summary.currentLevelFloorXp).toBe(400);
    expect(summary.nextLevelXp).toBe(900);
    expect(summary.xpToNextLevel).toBe(440);
  });
});
