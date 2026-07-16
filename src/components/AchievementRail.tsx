import { Sparkles } from "lucide-react";
import type { Achievement } from "../types/models";
import { Card } from "./ui/card";

interface AchievementRailProps {
  achievements: Achievement[];
}

export function AchievementRail({ achievements }: AchievementRailProps) {
  return (
    <Card className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="rounded-2xl bg-accent/10 p-2 text-accent">
          <Sparkles className="h-5 w-5" />
        </span>
        <div>
          <h2 className="font-display text-xl font-semibold">Achievements</h2>
          <p className="text-sm text-muted">Automatic milestones based on streaks and XP.</p>
        </div>
      </div>
      {achievements.length ? (
        <div className="grid gap-3 md:grid-cols-2">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className="rounded-2xl border border-white/50 bg-white/60 p-4 dark:border-white/10 dark:bg-slate-950/25"
            >
              <p className="text-sm font-semibold text-ink">{achievement.title}</p>
              <p className="mt-1 text-sm text-muted">{achievement.description}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-accent">
                Unlocked {achievement.unlockedAt}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm leading-6 text-muted">
          Your first achievements unlock as soon as you create habits and keep your streaks alive.
        </p>
      )}
    </Card>
  );
}
