import type { TextareaHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-28 w-full rounded-2xl border border-slate-300/70 bg-white/80 px-4 py-3 text-sm text-ink shadow-sm transition placeholder:text-muted dark:border-white/10 dark:bg-slate-950/40",
        className
      )}
      {...props}
    />
  );
}
