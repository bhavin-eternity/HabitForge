import { ChevronLeft, ChevronRight } from "lucide-react";
import { addMonths, format, parseISO, subMonths } from "date-fns";
import type { DailyLog, Habit, MoodEntry } from "../types/models";
import { getMonthGrid } from "../lib/date";
import { moodMeta } from "../lib/utils";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface CalendarMonthProps {
  month: string;
  activeDate: string;
  habits: Habit[];
  logs: DailyLog[];
  moods: MoodEntry[];
  onMonthChange: (next: string) => void;
  onDateSelect: (date: string) => void;
}

export function CalendarMonth({
  month,
  activeDate,
  habits,
  logs,
  moods,
  onMonthChange,
  onDateSelect
}: CalendarMonthProps) {
  const cells = getMonthGrid(month);

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          iconLeft={<ChevronLeft className="h-4 w-4" />}
          onClick={() =>
            onMonthChange(format(subMonths(parseISO(month), 1), "yyyy-MM-dd"))
          }
        >
          Prev
        </Button>
        <h2 className="font-display text-xl font-semibold">
          {format(parseISO(month), "MMMM yyyy")}
        </h2>
        <Button
          variant="ghost"
          size="sm"
          iconLeft={<ChevronRight className="h-4 w-4" />}
          onClick={() =>
            onMonthChange(format(addMonths(parseISO(month), 1), "yyyy-MM-dd"))
          }
        >
          Next
        </Button>
      </div>
      <div className="grid grid-cols-7 gap-2 text-center text-xs uppercase tracking-[0.2em] text-muted">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {cells.map((date) => {
          const completionCount = logs.filter((log) => log.date === date && log.completed).length;
          const mood = moods.find((entry) => entry.date === date);
          const scheduled = habits.filter((habit) => !habit.archived).length;
          const percent = scheduled ? Math.round((completionCount / scheduled) * 100) : 0;

          return (
            <button
              key={date}
              type="button"
              onClick={() => onDateSelect(date)}
              className={`rounded-2xl border p-3 text-left transition ${
                activeDate === date
                  ? "border-accent bg-accent/10"
                  : "border-white/50 bg-white/55 dark:border-white/10 dark:bg-slate-950/20"
              }`}
            >
              <span className="text-sm font-semibold text-ink">
                {format(parseISO(date), "d")}
              </span>
              <span className="mt-2 block text-xs text-muted">{percent}% done</span>
              <span className="mt-2 block text-sm">
                {mood?.mood ? moodMeta[mood.mood].emoji : ""}
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
