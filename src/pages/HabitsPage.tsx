import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { HabitFormDialog } from "../components/HabitFormDialog";
import { HabitCard } from "../components/HabitCard";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { useAppStore } from "../stores/app-store";
import type { Habit } from "../types/models";
import { todayKey } from "../lib/date";

export default function HabitsPage() {
  const habits = useAppStore((state) => state.habits);
  const logs = useAppStore((state) => state.logs);
  const createHabit = useAppStore((state) => state.createHabit);
  const updateHabit = useAppStore((state) => state.updateHabit);
  const archiveHabit = useAppStore((state) => state.archiveHabit);
  const restoreHabit = useAppStore((state) => state.restoreHabit);
  const deleteHabit = useAppStore((state) => state.deleteHabit);
  const duplicateHabit = useAppStore((state) => state.duplicateHabit);
  const toggleHabit = useAppStore((state) => state.toggleHabit);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Habit | null>(null);
  const today = todayKey();

  const activeHabits = useMemo(() => habits.filter((habit) => !habit.archived), [habits]);
  const archivedHabits = useMemo(() => habits.filter((habit) => habit.archived), [habits]);

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Builder"
        title="Design the routines you want to keep."
        description="Create, edit, archive, duplicate, and restore habits without leaving your local device."
        action={
          <Button iconLeft={<Plus className="h-4 w-4" />} onClick={() => setOpen(true)}>
            New Habit
          </Button>
        }
      />

      <Card className="space-y-4">
        <h2 className="font-display text-xl font-semibold">Active Habits</h2>
        <div className="space-y-3">
          {activeHabits.length ? (
            activeHabits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                completed={logs.some(
                  (log) => log.habitId === habit.id && log.date === today && log.completed
                )}
                onToggle={() => toggleHabit(habit.id, today)}
                onEdit={() => {
                  setEditing(habit);
                  setOpen(true);
                }}
                onArchive={() => archiveHabit(habit.id)}
                onDelete={() => deleteHabit(habit.id)}
                onDuplicate={() => duplicateHabit(habit.id)}
              />
            ))
          ) : (
            <p className="text-sm leading-6 text-muted">
              No active habits yet. Start with one small routine you can repeat daily.
            </p>
          )}
        </div>
      </Card>

      <Card className="space-y-4">
        <h2 className="font-display text-xl font-semibold">Archived Habits</h2>
        <div className="space-y-3">
          {archivedHabits.length ? (
            archivedHabits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                completed={false}
                onToggle={() => Promise.resolve()}
                onRestore={() => restoreHabit(habit.id)}
                onDelete={() => deleteHabit(habit.id)}
              />
            ))
          ) : (
            <p className="text-sm leading-6 text-muted">
              Archived habits appear here so you can restore them when a season changes.
            </p>
          )}
        </div>
      </Card>

      <HabitFormDialog
        open={open}
        initialHabit={editing}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) {
            setEditing(null);
          }
        }}
        onSubmit={(values) =>
          editing ? updateHabit(editing.id, values) : createHabit(values)
        }
      />
    </section>
  );
}
