import { useEffect, useState } from "react";
import type { MoodEntry } from "../types/models";
import { moodMeta } from "../lib/utils";
import { Card } from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";

interface MoodPickerProps {
  mood?: MoodEntry;
  onSave: (mood: MoodEntry["mood"], note: string) => Promise<void>;
}

export function MoodPicker({ mood, onSave }: MoodPickerProps) {
  const [note, setNote] = useState(mood?.note ?? "");
  const entries = Object.entries(moodMeta) as Array<
    [MoodEntry["mood"], (typeof moodMeta)[MoodEntry["mood"]]]
  >;

  useEffect(() => {
    setNote(mood?.note ?? "");
  }, [mood?.note]);

  return (
    <Card className="space-y-4">
      <div>
        <h2 className="font-display text-xl font-semibold">Daily Mood</h2>
        <p className="mt-1 text-sm text-muted">
          One check-in per day helps HabitForge connect energy with consistency.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {entries.map(([key, meta]) => (
          <button
            key={key}
            type="button"
            onClick={() => void onSave(key, note)}
            className={`rounded-2xl border px-4 py-4 text-center transition ${
              mood?.mood === key
                ? "border-accent bg-accent/10"
                : "border-white/50 bg-white/55 dark:border-white/10 dark:bg-slate-950/20"
            }`}
          >
            <span className="text-2xl">{meta.emoji}</span>
            <span className="mt-2 block text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {meta.label}
            </span>
          </button>
        ))}
      </div>
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-ink">Reflection</span>
        <Textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="What affected today?"
        />
      </label>
      <p className="text-xs leading-5 text-muted">
        Tip: tap a mood, then add a quick note. Updates save locally right away.
      </p>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => void onSave(mood?.mood ?? "good", note)}
      >
        Save reflection
      </Button>
    </Card>
  );
}
