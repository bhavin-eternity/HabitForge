import { todayKey } from "../lib/date";
import type { Achievement, DailyLog, Habit } from "../types/models";
import { calculateTotalXp } from "./xp";
import { calculateHabitPerformance } from "./stats";

const achievementCatalog: Array<{
  id: string;
  title: string;
  description: string;
  isUnlocked: (habits: Habit[], logs: DailyLog[]) => boolean;
}> = [
  {
    id: "first-habit",
    title: "First Habit",
    description: "Create your first habit.",
    isUnlocked: (habits) => habits.length >= 1
  },
  {
    id: "streak-3",
    title: "3 Day Streak",
    description: "Reach a 3 day streak on any habit.",
    isUnlocked: (habits, logs) =>
      habits.some((habit) => calculateHabitPerformance(habit, logs).currentStreak >= 3)
  },
  {
    id: "streak-7",
    title: "7 Day Streak",
    description: "Reach a 7 day streak on any habit.",
    isUnlocked: (habits, logs) =>
      habits.some((habit) => calculateHabitPerformance(habit, logs).currentStreak >= 7)
  },
  {
    id: "streak-30",
    title: "30 Day Streak",
    description: "Reach a 30 day streak on any habit.",
    isUnlocked: (habits, logs) =>
      habits.some((habit) => calculateHabitPerformance(habit, logs).currentStreak >= 30)
  },
  {
    id: "completions-100",
    title: "100 Completions",
    description: "Log 100 completed habit check-ins.",
    isUnlocked: (_, logs) => logs.filter((log) => log.completed).length >= 100
  },
  {
    id: "xp-500",
    title: "500 XP",
    description: "Earn your first 500 XP.",
    isUnlocked: (habits, logs) => calculateTotalXp(habits, logs) >= 500
  },
  {
    id: "xp-1000",
    title: "1000 XP",
    description: "Cross the 1000 XP milestone.",
    isUnlocked: (habits, logs) => calculateTotalXp(habits, logs) >= 1000
  },
  {
    id: "consistency-master",
    title: "Consistency Master",
    description: "Complete at least one habit on 10 consecutive days.",
    isUnlocked: (_, logs) => hasConsecutiveCompletions(logs, 10)
  }
];

export function deriveAchievements(
  habits: Habit[],
  logs: DailyLog[],
  existing: Achievement[]
) {
  const existingIds = new Set(existing.map((achievement) => achievement.id));

  return achievementCatalog
    .filter((achievement) => !existingIds.has(achievement.id))
    .filter((achievement) => achievement.isUnlocked(habits, logs))
    .map<Achievement>((achievement) => ({
      id: achievement.id,
      title: achievement.title,
      description: achievement.description,
      unlockedAt: todayKey()
    }));
}

function hasConsecutiveCompletions(logs: DailyLog[], threshold: number) {
  const dates = [...new Set(logs.filter((log) => log.completed).map((log) => log.date))].sort();

  if (!dates.length) {
    return false;
  }

  let streak = 1;

  for (let index = 1; index < dates.length; index += 1) {
    const previous = new Date(dates[index - 1]).getTime();
    const current = new Date(dates[index]).getTime();
    const oneDay = 24 * 60 * 60 * 1000;

    if (current - previous === oneDay) {
      streak += 1;

      if (streak >= threshold) {
        return true;
      }
    } else {
      streak = 1;
    }
  }

  return false;
}
