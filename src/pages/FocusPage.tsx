import { Target } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { HabitCard } from "../components/HabitCard";
import { Card } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { useAppStore } from "../stores/app-store";
import { calculateDashboardStats } from "../services/stats";
import { todayKey } from "../lib/date";

export default function FocusPage() {
  const habits = useAppStore((state) => state.habits).filter((habit) => !habit.archived);
  const logs = useAppStore((state) => state.logs);
  const toggleHabit = useAppStore((state) => state.toggleHabit);
  const today = todayKey();
  const stats = calculateDashboardStats(habits, logs, today);

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Focus"
        title="A stripped-back screen for getting today done."
        description="Large tap targets, no charts, no extra decisions. Just the habits that matter right now."
      />
      <Card className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="rounded-2xl bg-accent/12 p-3 text-accent">
              <Target className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-2xl font-semibold">
                {stats.todayCompleted}/{stats.todayTotal || 0} complete
              </p>
              <p className="text-sm text-muted">Stay with the next tap.</p>
            </div>
          </div>
          <span className="text-3xl font-semibold text-accent">{stats.completionPercentage}%</span>
        </div>
        <Progress value={stats.completionPercentage} className="h-4" />
      </Card>

      <div className="space-y-4">
        {habits.length ? (
          habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              compact
              completed={logs.some(
                (log) => log.habitId === habit.id && log.date === today && log.completed
              )}
              onToggle={() => toggleHabit(habit.id, today)}
            />
          ))
        ) : (
          <Card>
            <p className="text-sm leading-6 text-muted">
              Focus mode comes alive once you add a few active habits.
            </p>
          </Card>
        )}
      </div>
    </section>
  );
}
