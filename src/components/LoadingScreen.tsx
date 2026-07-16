import { cn } from "../lib/utils";

interface LoadingScreenProps {
  label: string;
  tone?: "default" | "error";
}

export function LoadingScreen({
  label,
  tone = "default"
}: LoadingScreenProps) {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-10">
      <div
        className={cn(
          "glass-panel relative max-w-md overflow-hidden rounded-[2rem] p-8 text-center",
          "noise"
        )}
      >
        <div
          className={cn(
            "mx-auto mb-5 h-14 w-14 animate-pulse rounded-2xl border border-white/50",
            tone === "error" ? "bg-danger/20" : "bg-accent/20"
          )}
        />
        <h1 className="font-display text-2xl font-semibold">HabitForge</h1>
        <p
          className={cn(
            "mt-3 text-sm leading-6 text-muted",
            tone === "error" && "text-danger"
          )}
        >
          {label}
        </p>
      </div>
    </main>
  );
}
