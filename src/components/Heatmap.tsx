import { buildHeatmap } from "../services/stats";
import type { DailyLog } from "../types/models";
import { Card } from "./ui/card";

interface HeatmapProps {
  logs: DailyLog[];
}

const intensityClasses = [
  "bg-white/40 dark:bg-white/10",
  "bg-emerald-200 dark:bg-emerald-900/50",
  "bg-emerald-300 dark:bg-emerald-800/70",
  "bg-emerald-400 dark:bg-emerald-700/80",
  "bg-emerald-500 dark:bg-emerald-500"
];

export function Heatmap({ logs }: HeatmapProps) {
  const cells = buildHeatmap(logs);

  return (
    <Card className="space-y-4">
      <div>
        <h2 className="font-display text-xl font-semibold">Year Heatmap</h2>
        <p className="mt-1 text-sm text-muted">
          GitHub-style consistency view across the last 365 days.
        </p>
      </div>
      <div className="grid auto-cols-max grid-flow-col grid-rows-7 gap-1 overflow-x-auto pb-2">
        {cells.map((cell) => (
          <div
            key={cell.date}
            className={`h-4 w-4 rounded-[0.35rem] ${intensityClasses[cell.intensity]}`}
            title={`${cell.date}: ${cell.count} completions`}
          />
        ))}
      </div>
      <div className="flex items-center gap-2 text-xs text-muted">
        <span>Less</span>
        {intensityClasses.map((className) => (
          <span key={className} className={`h-3 w-3 rounded-sm ${className}`} />
        ))}
        <span>More</span>
      </div>
    </Card>
  );
}
