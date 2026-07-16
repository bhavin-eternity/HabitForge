import type { ReactNode } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import type { DailyLog, Habit, MoodEntry } from "../types/models";
import {
  buildMoodCorrelation,
  buildMonthlySeries,
  buildWeeklySeries,
  buildXpSeries
} from "../services/stats";
import { Card } from "./ui/card";

interface ChartsPanelProps {
  habits: Habit[];
  logs: DailyLog[];
  moods: MoodEntry[];
}

export function ChartsPanel({ habits, logs, moods }: ChartsPanelProps) {
  const weekly = buildWeeklySeries(logs);
  const monthly = buildMonthlySeries(logs);
  const xpSeries = buildXpSeries(habits, logs);
  const moodSeries = buildMoodCorrelation(logs, moods);

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <ChartCard title="Weekly Activity" description="A quick pulse-check of recent completions.">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={weekly}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.2} />
            <XAxis dataKey="name" stroke="currentColor" opacity={0.4} />
            <YAxis stroke="currentColor" opacity={0.4} />
            <Tooltip />
            <Bar dataKey="completed" fill="#f97316" radius={[12, 12, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Monthly Momentum" description="Completion volume across the last 30 days.">
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={monthly}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.2} />
            <XAxis dataKey="date" stroke="currentColor" opacity={0.4} />
            <YAxis stroke="currentColor" opacity={0.4} />
            <Tooltip />
            <Area dataKey="completed" fill="#38bdf8" fillOpacity={0.24} stroke="#0ea5e9" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="XP Growth" description="Your local progression curve, stored only on-device.">
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={xpSeries}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.2} />
            <XAxis dataKey="date" stroke="currentColor" opacity={0.4} />
            <YAxis stroke="currentColor" opacity={0.4} />
            <Tooltip />
            <Area dataKey="xp" fill="#22c55e" fillOpacity={0.2} stroke="#22c55e" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Mood Correlation" description="Compare mood labels with completion rates.">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={moodSeries}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.2} />
            <XAxis dataKey="mood" stroke="currentColor" opacity={0.4} />
            <YAxis stroke="currentColor" opacity={0.4} />
            <Tooltip />
            <Bar dataKey="completionRate" fill="#8b5cf6" radius={[12, 12, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}

function ChartCard({
  title,
  description,
  children
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Card className="space-y-4">
      <div>
        <h2 className="font-display text-xl font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>
      {children}
    </Card>
  );
}
