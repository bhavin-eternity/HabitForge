import { cn } from "../../lib/utils";

interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
  description?: string;
}

export function Switch({
  checked,
  onCheckedChange,
  label,
  description
}: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className="flex w-full items-center justify-between gap-4 rounded-2xl border border-white/50 bg-white/60 px-4 py-3 text-left dark:border-white/10 dark:bg-slate-950/30"
    >
      <span>
        <span className="block text-sm font-semibold text-ink">{label}</span>
        {description ? (
          <span className="mt-1 block text-xs leading-5 text-muted">{description}</span>
        ) : null}
      </span>
      <span
        className={cn(
          "relative inline-flex h-7 w-12 rounded-full transition",
          checked ? "bg-accent" : "bg-slate-300 dark:bg-slate-700"
        )}
      >
        <span
          className={cn(
            "absolute top-1 h-5 w-5 rounded-full bg-white transition",
            checked ? "left-6" : "left-1"
          )}
        />
      </span>
    </button>
  );
}
