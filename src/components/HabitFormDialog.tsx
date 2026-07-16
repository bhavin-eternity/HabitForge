import { useEffect, useState } from "react";
import type { Habit } from "../types/models";
import type { HabitInput } from "../stores/app-store";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select } from "./ui/select";
import { Textarea } from "./ui/textarea";

interface HabitFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialHabit?: Habit | null;
  onSubmit: (values: HabitInput) => Promise<void>;
}

const colorOptions = ["#f97316", "#0ea5e9", "#22c55e", "#f43f5e", "#8b5cf6", "#facc15"];

const emptyState: HabitInput = {
  name: "",
  description: "",
  emoji: "🔥",
  color: "#f97316",
  difficulty: "medium"
};

export function HabitFormDialog({
  open,
  onOpenChange,
  initialHabit,
  onSubmit
}: HabitFormDialogProps) {
  const [form, setForm] = useState<HabitInput>(emptyState);

  useEffect(() => {
    if (initialHabit) {
      setForm({
        name: initialHabit.name,
        description: initialHabit.description,
        emoji: initialHabit.emoji,
        color: initialHabit.color,
        difficulty: initialHabit.difficulty
      });
      return;
    }

    setForm(emptyState);
  }, [initialHabit, open]);

  if (!open) {
    return null;
  }

  const title = initialHabit ? "Edit habit" : "Create habit";

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-slate-950/60 p-4 backdrop-blur-sm md:items-center md:justify-center">
      <div className="w-full max-w-lg rounded-[2rem] border border-white/50 bg-canvas p-6 shadow-2xl dark:border-white/10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-muted">
              Personal, offline-first habit building with fast daily check-ins.
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
        <form
          className="mt-6 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            void onSubmit(form).then(() => onOpenChange(false));
          }}
        >
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Name</span>
            <Input
              required
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              placeholder="Read for 20 minutes"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Description</span>
            <Textarea
              value={form.description}
              onChange={(event) =>
                setForm((current) => ({ ...current, description: event.target.value }))
              }
              placeholder="Why this habit matters"
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-ink">Emoji</span>
              <Input
                maxLength={2}
                value={form.emoji}
                onChange={(event) =>
                  setForm((current) => ({ ...current, emoji: event.target.value || "🔥" }))
                }
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-ink">Difficulty</span>
              <Select
                value={form.difficulty}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    difficulty: event.target.value as HabitInput["difficulty"]
                  }))
                }
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
                <option value="legendary">Legendary</option>
              </Select>
            </label>
          </div>
          <div>
            <span className="mb-2 block text-sm font-medium text-ink">Color</span>
            <div className="flex flex-wrap gap-3">
              {colorOptions.map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={`Select ${color}`}
                  onClick={() => setForm((current) => ({ ...current, color }))}
                  className={`h-10 w-10 rounded-full border-2 ${
                    form.color === color ? "border-ink" : "border-transparent"
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" size="md" type="button" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">{initialHabit ? "Save changes" : "Create habit"}</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
