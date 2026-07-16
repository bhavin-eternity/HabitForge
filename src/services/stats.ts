import {
  addDays,
  differenceInCalendarDays,
  format,
  parseISO,
  startOfWeek,
  subDays
} from "date-fns";
import type {
  DailyLog,
  DashboardStats,
  Habit,
  HabitPerformance,
  MoodEntry
} from "../types/models";
import { percentage } from "../lib/utils";
import { todayKey } from "../lib/date";
import { calculateTotalXp, getLevelSummary } from "./xp";

export function calculateHabitPerformance(
  habit: Habit,
  logs: DailyLog[],
  endDate = todayKey()
): HabitPerformance {
  const completedDates = logs
    .filter((log) => log.habitId === habit.id && log.completed)
    .map((log) => log.date)
    .sort();
  const created = parseISO(habit.createdAt);
  const end = parseISO(endDate);
  const currentStreak = getCurrentStreak(completedDates, endDate);
  const longestStreak = getLongestStreak(completedDates);
  const totalCompletions = completedDates.length;
  const daysSinceCreated = Math.max(differenceInCalendarDays(end, created) + 1, 1);
  const missedDays = Math.max(daysSinceCreated - totalCompletions, 0);
  const completionRate = percentage(totalCompletions, daysSinceCreated);

  return {
    habitId: habit.id,
    currentStreak,
    longestStreak,
    totalCompletions,
    missedDays,
    completionRate
  };
}

export function calculateDashboardStats(
  habits: Habit[],
  logs: DailyLog[],
  today = todayKey()
): DashboardStats {
  const activeHabits = habits.filter((habit) => !habit.archived);
  const todayLogs = logs.filter((log) => log.date === today && log.completed);
  const performances = activeHabits.map((habit) =>
    calculateHabitPerformance(habit, logs, today)
  );
  const totalCompletions = logs.filter((log) => log.completed).length;
  const earliestHabit = habits
    .map((habit) => parseISO(habit.createdAt))
    .sort((left, right) => left.getTime() - right.getTime())[0];
  const daysActive = earliestHabit
    ? Math.max(differenceInCalendarDays(parseISO(today), earliestHabit) + 1, 1)
    : 0;
  const totalXp = calculateTotalXp(habits, logs);
  const level = getLevelSummary(totalXp);

  return {
    todayCompleted: todayLogs.length,
    todayTotal: activeHabits.length,
    completionPercentage: percentage(todayLogs.length, activeHabits.length),
    bestStreak: performances.reduce(
      (best, performance) => Math.max(best, performance.longestStreak),
      0
    ),
    totalHabits: activeHabits.length,
    totalCompletions,
    averageCompletion: average(
      performances.map((performance) => performance.completionRate)
    ),
    daysActive,
    totalXp,
    currentLevel: level.level
  };
}

export function getCurrentStreak(completedDates: string[], today = todayKey()) {
  const completed = new Set(completedDates);
  let streak = 0;
  let cursor = parseISO(today);

  while (completed.has(format(cursor, "yyyy-MM-dd"))) {
    streak += 1;
    cursor = subDays(cursor, 1);
  }

  return streak;
}

export function getLongestStreak(completedDates: string[]) {
  if (!completedDates.length) {
    return 0;
  }

  const uniqueDates = [...new Set(completedDates)].sort();
  let longest = 1;
  let streak = 1;

  for (let index = 1; index < uniqueDates.length; index += 1) {
    const previous = parseISO(uniqueDates[index - 1]);
    const current = parseISO(uniqueDates[index]);
    const expected = subDays(current, 1);

    if (format(previous, "yyyy-MM-dd") === format(expected, "yyyy-MM-dd")) {
      streak += 1;
      longest = Math.max(longest, streak);
    } else {
      streak = 1;
    }
  }

  return longest;
}

export function buildHeatmap(logs: DailyLog[], days = 365, today = todayKey()) {
  const byDate = new Map<string, number>();

  for (const log of logs) {
    if (!log.completed) {
      continue;
    }

    const count = byDate.get(log.date) ?? 0;
    byDate.set(log.date, count + 1);
  }

  return Array.from({ length: days }, (_, index) => {
    const date = format(subDays(parseISO(today), days - index - 1), "yyyy-MM-dd");
    const count = byDate.get(date) ?? 0;
    return {
      date,
      count,
      intensity: Math.min(count, 4)
    };
  });
}

export function buildWeeklySeries(logs: DailyLog[], today = todayKey()) {
  const start = startOfWeek(parseISO(today), { weekStartsOn: 1 });
  return Array.from({ length: 7 }, (_, index) => {
    const date = format(addDays(start, index), "yyyy-MM-dd");
    const completed = logs.filter((log) => log.date === date && log.completed).length;
    return {
      name: format(parseISO(date), "EEE"),
      completed
    };
  });
}

export function buildMonthlySeries(logs: DailyLog[], today = todayKey()) {
  return Array.from({ length: 30 }, (_, index) => {
    const date = format(subDays(parseISO(today), 29 - index), "yyyy-MM-dd");
    const completed = logs.filter((log) => log.date === date && log.completed).length;
    return {
      date: format(parseISO(date), "MMM d"),
      completed
    };
  });
}

export function buildXpSeries(habits: Habit[], logs: DailyLog[], today = todayKey()) {
  const start = subDays(parseISO(today), 29);
  const running = new Map<string, number>();
  const habitById = new Map(habits.map((habit) => [habit.id, habit]));

  for (const log of logs) {
    if (!log.completed) {
      continue;
    }

    const habit = habitById.get(log.habitId);
    if (!habit) {
      continue;
    }

    const current = running.get(log.date) ?? 0;
    running.set(log.date, current + (habit ? getXpForHabit(habit) : 0));
  }

  let cumulative = 0;

  return Array.from({ length: 30 }, (_, index) => {
    const date = format(addDays(start, index), "yyyy-MM-dd");
    cumulative += running.get(date) ?? 0;
    return {
      date: format(parseISO(date), "MMM d"),
      xp: cumulative
    };
  });
}

export function buildMoodCorrelation(logs: DailyLog[], moods: MoodEntry[]) {
  const moodByDate = new Map(moods.map((mood) => [mood.date, mood]));
  const grouped = new Map<string, { total: number; completed: number }>();

  for (const log of logs) {
    const mood = moodByDate.get(log.date);

    if (!mood) {
      continue;
    }

    const key = mood.mood;
    const current = grouped.get(key) ?? { total: 0, completed: 0 };
    current.total += 1;
    current.completed += log.completed ? 1 : 0;
    grouped.set(key, current);
  }

  return Array.from(grouped.entries()).map(([mood, data]) => ({
    mood,
    completionRate: percentage(data.completed, data.total)
  }));
}

function average(values: number[]) {
  if (!values.length) {
    return 0;
  }

  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}

function getXpForHabit(habit: Habit) {
  switch (habit.difficulty) {
    case "easy":
      return 10;
    case "medium":
      return 25;
    case "hard":
      return 50;
    case "legendary":
      return 100;
  }
}
