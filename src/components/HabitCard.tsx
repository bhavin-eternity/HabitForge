import { Check, Copy, Pencil, RotateCcw, Trash2 } from "lucide-react";
import type { Habit } from "../types/models";
import { difficultyLabel, difficultyTint } from "../lib/utils";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";

interface HabitCardProps {
  habit: Habit;
  completed: boolean;
  onToggle: () => Promise<void>;
  onEdit?: () => void;
  onArchive?: () => Promise<void>;
  onRestore?: () => Promise<void>;
  onDelete?: () => Promise<void>;
  onDuplicate?: () => Promise<void>;
  compact?: boolean;
}

export function HabitCard({
  habit,
  completed,
  onToggle,
  onEdit,
  onArchive,
  onRestore,
  onDelete,
  onDuplicate,
  compact = false
}: HabitCardProps) {
  return (
    <Card
      className={`relative overflow-hidden border-l-4 ${compact ? "px-4 py-4" : "px-5 py-5"}`}
      style={{ borderLeftColor: habit.color }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => void onToggle()}
            className={`flex h-12 w-12 items-center justify-center rounded-2xl border text-2xl transition ${
              completed
                ? "border-emerald-400 bg-emerald-500/15"
                : "border-white/50 bg-white/55 dark:border-white/10 dark:bg-slate-950/20"
            }`}
            aria-label={`Toggle ${habit.name}`}
            title={completed ? "Mark as not done" : "Mark as done"}
          >
            {completed ? <Check className="h-6 w-6 text-emerald-600" /> : habit.emoji}
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold text-ink">{habit.name}</h3>
              <Badge className={difficultyTint[habit.difficulty]}>
                {difficultyLabel[habit.difficulty]}
              </Badge>
              {habit.archived ? (
                <Badge className="bg-slate-500/15 text-slate-600 dark:text-slate-300">
                  Archived
                </Badge>
              ) : null}
            </div>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted">{habit.description}</p>
          </div>
        </div>
        <div className="text-right">
          <button
            type="button"
            onClick={() => void onToggle()}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              completed
                ? "bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/25"
                : "bg-accent text-white hover:bg-orange-500"
            }`}
            title={completed ? "Undo completion" : "Mark habit done"}
          >
            {completed ? "Done today" : "Mark done"}
          </button>
        </div>
      </div>
      {(onEdit || onArchive || onRestore || onDelete || onDuplicate) && !compact ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {onEdit ? (
            <Button
              variant="ghost"
              size="sm"
              iconLeft={<Pencil className="h-4 w-4" />}
              onClick={onEdit}
            >
              Edit
            </Button>
          ) : null}
          {onDuplicate ? (
            <Button
              variant="ghost"
              size="sm"
              iconLeft={<Copy className="h-4 w-4" />}
              onClick={() => void onDuplicate()}
            >
              Duplicate
            </Button>
          ) : null}
          {habit.archived ? (
            onRestore ? (
              <Button
                variant="ghost"
                size="sm"
                iconLeft={<RotateCcw className="h-4 w-4" />}
                onClick={() => void onRestore()}
              >
                Restore
              </Button>
            ) : null
          ) : onArchive ? (
            <Button variant="ghost" size="sm" onClick={() => void onArchive()}>
              Archive
            </Button>
          ) : null}
          {onDelete ? (
            <Button
              variant="ghost"
              size="sm"
              iconLeft={<Trash2 className="h-4 w-4" />}
              onClick={() => void onDelete()}
            >
              Delete
            </Button>
          ) : null}
        </div>
      ) : null}
    </Card>
  );
}
