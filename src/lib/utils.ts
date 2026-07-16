import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Difficulty, MoodValue } from "../types/models";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const difficultyXp: Record<Difficulty, number> = {
  easy: 10,
  medium: 25,
  hard: 50,
  legendary: 100
};

export const difficultyLabel: Record<Difficulty, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  legendary: "Legendary"
};

export const difficultyTint: Record<Difficulty, string> = {
  easy: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  medium: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  hard: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  legendary: "bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300"
};

export const moodMeta: Record<
  MoodValue,
  { emoji: string; label: string; score: number }
> = {
  great: { emoji: "😁", label: "Great", score: 5 },
  good: { emoji: "🙂", label: "Good", score: 4 },
  okay: { emoji: "😐", label: "Okay", score: 3 },
  bad: { emoji: "😔", label: "Bad", score: 2 },
  terrible: { emoji: "😭", label: "Terrible", score: 1 }
};

export function percentage(part: number, total: number) {
  if (!total) {
    return 0;
  }

  return Math.round((part / total) * 100);
}

export function clamp(value: number, min = 0, max = 100) {
  return Math.min(max, Math.max(min, value));
}

export function createId(prefix: string) {
  return `${prefix}_${crypto.randomUUID()}`;
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat().format(value);
}
