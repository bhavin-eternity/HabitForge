import { PageHeader } from "../components/PageHeader";
import { ChartsPanel } from "../components/ChartsPanel";
import { Heatmap } from "../components/Heatmap";
import { StatsGrid } from "../components/StatsGrid";
import { Card } from "../components/ui/card";
import { useAppStore } from "../stores/app-store";
import { calculateDashboardStats, calculateHabitPerformance } from "../services/stats";
import { buildMoodInsight } from "../services/insights";

export default function AnalyticsPage() {
  const habits = useAppStore((state) => state.habits);
  const logs = useAppStore((state) => state.logs);
  const moods = useAppStore((state) => state.moods);
  const achievements = useAppStore((state) => state.achievements);
  const stats = calculateDashboardStats(habits, logs);
  const topHabits = habits
    .filter((habit) => !habit.archived)
    .map((habit) => ({ habit, performance: calculateHabitPerformance(habit, logs) }))
    .sort((left, right) => right.performance.completionRate - left.performance.completionRate)
    .slice(0, 3);

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Insight"
        title="See the patterns behind your consistency."
        description="Weekly and monthly activity, XP growth, mood correlation, and a yearly heatmap all computed locally."
      />

      <StatsGrid
        stats={[
          {
            label: "Days Active",
            value: stats.daysActive,
            hint: "Days since your first habit",
            icon: "target"
          },
          {
            label: "Total Completions",
            value: stats.totalCompletions,
            hint: "All finished check-ins",
            icon: "flame"
          },
          {
            label: "Average Completion",
            value: `${stats.averageCompletion}%`,
            hint: "Across active habits",
            icon: "star"
          },
          {
            label: "Achievements",
            value: achievements.length,
            hint: "Milestones unlocked",
            icon: "trophy"
          }
        ]}
      />

      <ChartsPanel habits={habits} logs={logs} moods={moods} />
      <Heatmap logs={logs} />

      <div className="grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <Card className="space-y-4">
          <h2 className="font-display text-xl font-semibold">Top Habits</h2>
          {topHabits.length ? (
            topHabits.map(({ habit, performance }) => (
              <div
                key={habit.id}
                className="rounded-2xl border border-white/50 bg-white/60 p-4 dark:border-white/10 dark:bg-slate-950/20"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{habit.emoji}</span>
                  <div>
                    <p className="font-semibold text-ink">{habit.name}</p>
                    <p className="text-sm text-muted">
                      {performance.completionRate}% completion, longest streak {performance.longestStreak} days
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm leading-6 text-muted">
              Create habits and complete a few days to rank your strongest routines.
            </p>
          )}
        </Card>
        <Card>
          <h2 className="font-display text-xl font-semibold">Mood Insight</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            {buildMoodInsight(habits, logs, moods)}
          </p>
        </Card>
      </div>
    </section>
  );
}
