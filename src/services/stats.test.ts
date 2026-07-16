import { describe, expect, it } from "vitest";
import {
  buildMoodCorrelation,
  buildWeeklySeries,
  calculateHabitPerformance,
  getCurrentStreak,
  getLongestStreak
} from "./stats";
import type { DailyLog, Habit, MoodEntry } from "../types/models";

const habit: Habit = {
  id: "habit_1",
  name: "Meditate",
  description: "",
  emoji: "🧘",
  color: "#8b5cf6",
  difficulty: "medium",
  createdAt: "2026-07-10T00:00:00.000Z",
  archived: false
};

const logs: DailyLog[] = [
  { id: "1", habitId: habit.id, date: "2026-07-10", completed: true, notes: "" },
  { id: "2", habitId: habit.id, date: "2026-07-11", completed: true, notes: "" },
  { id: "3", habitId: habit.id, date: "2026-07-12", completed: true, notes: "" },
  { id: "4", habitId: habit.id, date: "2026-07-14", completed: true, notes: "" },
  { id: "5", habitId: habit.id, date: "2026-07-15", completed: true, notes: "" }
];

const moods: MoodEntry[] = [
  { id: "m1", date: "2026-07-10", mood: "good", note: "" },
  { id: "m2", date: "2026-07-11", mood: "great", note: "" },
  { id: "m3", date: "2026-07-15", mood: "great", note: "" }
];

describe("stats", () => {
  it("computes current streak up to the provided day", () => {
    expect(getCurrentStreak(logs.map((log) => log.date), "2026-07-15")).toBe(2);
  });

  it("computes the longest streak across the log history", () => {
    expect(getLongestStreak(logs.map((log) => log.date))).toBe(3);
  });

  it("calculates habit performance metrics", () => {
    const performance = calculateHabitPerformance(habit, logs, "2026-07-15");
    expect(performance.currentStreak).toBe(2);
    expect(performance.longestStreak).toBe(3);
    expect(performance.totalCompletions).toBe(5);
  });

  it("builds weekly chart data", () => {
    const weekly = buildWeeklySeries(logs, "2026-07-16");
    expect(weekly).toHaveLength(7);
    expect(weekly.some((entry) => entry.completed > 0)).toBe(true);
  });

  it("builds mood correlation summaries", () => {
    const correlation = buildMoodCorrelation(logs, moods);
    expect(correlation.find((entry) => entry.mood === "great")?.completionRate).toBe(100);
  });
});
