import type { ReactNode } from "react";
import { Flame, Sparkles, Target } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatsGrid } from "../components/StatsGrid";
import { MoodPicker } from "../components/MoodPicker";
import { HabitCard } from "../components/HabitCard";
import { AchievementRail } from "../components/AchievementRail";
import { InstallPrompt } from "../components/InstallPrompt";
import { Card } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { useAppStore } from "../stores/app-store";
import { calculateDashboardStats } from "../services/stats";
import { buildMoodInsight } from "../services/insights";
import { getLevelSummary } from "../services/xp";
import { todayKey } from "../lib/date";

export default function DashboardPage() {
  const habits = useAppStore((state) => state.habits);
  const logs = useAppStore((state) => state.logs);
  const moods = useAppStore((state) => state.moods);
  const achievements = useAppStore((state) => state.achievements);
  const toggleHabit = useAppStore((state) => state.toggleHabit);
  const saveMood = useAppStore((state) => state.saveMood);
  const today = todayKey();
  const stats = calculateDashboardStats(habits, logs, today);
  const level = getLevelSummary(stats.totalXp);
  const todayMood = moods.find((entry) => entry.date === today);
  const todayHabits = habits.filter((habit) => !habit.archived);
  const message = getMotivationalMessage(stats.completionPercentage);

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Today"
        title="Forge momentum without losing privacy."
        description="Fast local habit tracking, streak-aware analytics, and one-tap daily wins inside Telegram or your installed PWA."
      />

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/18 via-transparent to-sky-500/10" />
          <div className="relative space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  Your habits never leave your device.
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold">
                  {message}
                </h2>
              </div>
              <div className="rounded-[1.6rem] bg-white/75 px-4 py-3 text-right shadow-card dark:bg-slate-950/35">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Today</p>
                <p className="mt-1 font-display text-3xl font-semibold">
                  {stats.todayCompleted}/{stats.todayTotal || 0}
                </p>
              </div>
            </div>
            <Progress value={level.progress} />
            <div className="grid gap-3 sm:grid-cols-3">
              <HeroMetric label="Current level" value={`Lv. ${level.level}`} icon={<Sparkles className="h-4 w-4" />} />
              <HeroMetric label="XP to next level" value={level.xpToNextLevel} icon={<Target className="h-4 w-4" />} />
              <HeroMetric label="Best streak" value={`${stats.bestStreak} days`} icon={<Flame className="h-4 w-4" />} />
            </div>
          </div>
        </Card>
        <MoodPicker
          mood={todayMood}
          onSave={async (mood, note) => saveMood(mood, note, today)}
        />
      </div>

      <StatsGrid
        stats={[
          {
            label: "Completion",
            value: `${stats.completionPercentage}%`,
            hint: "Today’s finished habits",
            icon: "target"
          },
          {
            label: "Best Streak",
            value: stats.bestStreak,
            hint: "Longest active streak",
            icon: "flame"
          },
          {
            label: "XP Earned",
            value: stats.totalXp,
            hint: "Accumulated local progress",
            icon: "star"
          },
          {
            label: "Achievements",
            value: achievements.length,
            hint: "Unlocked automatically",
            icon: "trophy"
          }
        ]}
      />

      <Card className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold">Today&apos;s Habits</h2>
            <p className="mt-1 text-sm text-muted">
              Tap once to complete. Tap again to undo. Everything updates instantly.
            </p>
          </div>
          <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
            {todayHabits.length} active
          </span>
        </div>
        <div className="space-y-3">
          {todayHabits.length ? (
            todayHabits.map((habit) => (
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
            <p className="text-sm leading-6 text-muted">
              Create your first habit on the Habits page to start building streaks.
            </p>
          )}
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-xl font-semibold">Today&apos;s Insight</h2>
        <p className="mt-3 text-sm leading-6 text-muted">
          {buildMoodInsight(habits, logs, moods)}
        </p>
      </Card>

      <InstallPrompt />
      <AchievementRail achievements={achievements.slice(0, 6)} />
    </section>
  );
}

function HeroMetric({
  label,
  value,
  icon
}: {
  label: string;
  value: string | number;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-[1.4rem] border border-white/40 bg-white/65 p-4 shadow-sm dark:border-white/10 dark:bg-slate-950/25">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">{label}</p>
        <span className="text-accent">{icon}</span>
      </div>
      <p className="mt-3 font-display text-2xl font-semibold">{value}</p>
    </div>
  );
}

function getMotivationalMessage(percentage: number) {
  if (percentage >= 100) {
    return "Perfect day. Protect the streak.";
  }

  if (percentage >= 60) {
    return "You’re in motion. One more check-in keeps the heat on.";
  }

  if (percentage > 0) {
    return "Momentum has started. Stack the next small win.";
  }

  return "Start with one habit. Let the day tilt in your favor.";
}
