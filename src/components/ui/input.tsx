import type { InputHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-12 w-full rounded-2xl border border-slate-300/70 bg-white/80 px-4 text-sm text-ink shadow-sm transition placeholder:text-muted dark:border-white/10 dark:bg-slate-950/40",
        className
      )}
      {...props}
    />
  );
}
