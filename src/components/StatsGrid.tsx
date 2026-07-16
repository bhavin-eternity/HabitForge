import { Flame, Star, Target, Trophy } from "lucide-react";
import { Card } from "./ui/card";
import { formatNumber } from "../lib/utils";

interface StatsGridProps {
  stats: Array<{
    label: string;
    value: number | string;
    hint: string;
    icon: "target" | "flame" | "star" | "trophy";
  }>;
}

const icons = {
  target: Target,
  flame: Flame,
  star: Star,
  trophy: Trophy
};

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = icons[stat.icon];
        return (
          <Card key={stat.label} className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">{stat.label}</span>
              <span className="rounded-2xl bg-accent/10 p-2 text-accent">
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold">
                {typeof stat.value === "number" ? formatNumber(stat.value) : stat.value}
              </p>
              <p className="mt-1 text-xs text-muted">{stat.hint}</p>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
