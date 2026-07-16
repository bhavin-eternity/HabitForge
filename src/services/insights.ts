import type { DailyLog, Habit, MoodEntry } from "../types/models";
import { moodMeta, percentage } from "../lib/utils";

export function buildMoodInsight(habits: Habit[], logs: DailyLog[], moods: MoodEntry[]) {
  if (!habits.length || !moods.length || !logs.length) {
    return "Log a few moods and completions to unlock habit-to-mood insights.";
  }

  const habitScores = habits
    .map((habit) => {
      const moodDays = moods.filter((entry) =>
        logs.some((log) => log.habitId === habit.id && log.date === entry.date && log.completed)
      );

      if (!moodDays.length) {
        return null;
      }

      const averageMood =
        moodDays.reduce((sum, entry) => sum + moodMeta[entry.mood].score, 0) / moodDays.length;
      return { habit, averageMood, completions: moodDays.length };
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))
    .sort((left, right) => right.averageMood - left.averageMood);

  if (!habitScores.length) {
    return "Your mood insights will appear once completed habits overlap with mood check-ins.";
  }

  const bestHabit = habitScores[0];
  const uplift = percentage(bestHabit.averageMood, 5);
  return `When you complete ${bestHabit.habit.name}, your recorded mood averages ${uplift}% of the max mood score.`;
}
