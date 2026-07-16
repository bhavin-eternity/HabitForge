import type { SelectHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

export function Select({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-12 w-full rounded-2xl border border-slate-300/70 bg-white/80 px-4 text-sm text-ink shadow-sm transition dark:border-white/10 dark:bg-slate-950/40",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
