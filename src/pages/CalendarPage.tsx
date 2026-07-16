import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { CalendarMonth } from "../components/CalendarMonth";
import { Card } from "../components/ui/card";
import { useAppStore } from "../stores/app-store";
import { formatLongDate, todayKey } from "../lib/date";
import { moodMeta } from "../lib/utils";

export default function CalendarPage() {
  const habits = useAppStore((state) => state.habits);
  const logs = useAppStore((state) => state.logs);
  const moods = useAppStore((state) => state.moods);
  const activeDate = useAppStore((state) => state.activeDate);
  const setActiveDate = useAppStore((state) => state.setActiveDate);
  const [month, setMonth] = useState(todayKey());

  const dayLogs = logs.filter((log) => log.date === activeDate);
  const dayMood = moods.find((entry) => entry.date === activeDate);

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Timeline"
        title="Look at your month one day at a time."
        description="Inspect completed habits, missed check-ins, and mood entries from a compact monthly calendar."
      />

      <div className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
        <CalendarMonth
          month={month}
          activeDate={activeDate}
          habits={habits}
          logs={logs}
          moods={moods}
          onMonthChange={setMonth}
          onDateSelect={setActiveDate}
        />
        <Card className="space-y-4">
          <div>
            <h2 className="font-display text-xl font-semibold">{formatLongDate(activeDate)}</h2>
            <p className="mt-1 text-sm text-muted">
              Daily detail for completions and your recorded mood.
            </p>
          </div>
          <div className="space-y-3">
            {habits.filter((habit) => !habit.archived).map((habit) => {
              const completed = dayLogs.some(
                (log) => log.habitId === habit.id && log.completed
              );
              return (
                <div
                  key={habit.id}
                  className="rounded-2xl border border-white/50 bg-white/60 px-4 py-3 dark:border-white/10 dark:bg-slate-950/20"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-ink">
                      {habit.emoji} {habit.name}
                    </span>
                    <span className={completed ? "text-emerald-500" : "text-muted"}>
                      {completed ? "Completed" : "Missed"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="rounded-2xl border border-white/50 bg-white/60 px-4 py-4 dark:border-white/10 dark:bg-slate-950/20">
            <p className="text-sm font-semibold text-ink">Mood</p>
            {dayMood ? (
              <p className="mt-2 text-sm text-muted">
                {moodMeta[dayMood.mood].emoji} {moodMeta[dayMood.mood].label}
                {dayMood.note ? ` - ${dayMood.note}` : ""}
              </p>
            ) : (
              <p className="mt-2 text-sm text-muted">No mood recorded for this day yet.</p>
            )}
          </div>
        </Card>
      </div>
    </section>
  );
}
