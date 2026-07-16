import type { DailyLog, Habit, LevelSummary } from "../types/models";
import { difficultyXp } from "../lib/utils";

export function calculateTotalXp(habits: Habit[], logs: DailyLog[]) {
  const habitById = new Map(habits.map((habit) => [habit.id, habit]));

  return logs.reduce((sum, log) => {
    if (!log.completed) {
      return sum;
    }

    const habit = habitById.get(log.habitId);
    return sum + (habit ? difficultyXp[habit.difficulty] : 0);
  }, 0);
}

export function getLevelSummary(totalXp: number): LevelSummary {
  const level = Math.floor(Math.sqrt(totalXp / 100));
  const currentLevelFloorXp = level * level * 100;
  const nextLevelXp = (level + 1) * (level + 1) * 100;
  const xpToNextLevel = Math.max(nextLevelXp - totalXp, 0);
  const progress =
    nextLevelXp === currentLevelFloorXp
      ? 100
      : ((totalXp - currentLevelFloorXp) /
          (nextLevelXp - currentLevelFloorXp)) *
        100;

  return {
    totalXp,
    level,
    currentLevelFloorXp,
    nextLevelXp,
    xpToNextLevel,
    progress
  };
}
