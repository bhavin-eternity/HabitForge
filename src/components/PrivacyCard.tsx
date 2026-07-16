import { ShieldCheck } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

interface PrivacyCardProps {
  onReset: () => Promise<void>;
}

export function PrivacyCard({ onReset }: PrivacyCardProps) {
  return (
    <Card className="space-y-5">
      <div className="flex items-start gap-4">
        <span className="rounded-2xl bg-emerald-500/15 p-3 text-emerald-500">
          <ShieldCheck className="h-5 w-5" />
        </span>
        <div>
          <h2 className="font-display text-xl font-semibold">Privacy by Default</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            HabitForge keeps habits, moods, streaks, and backups on your device only. No
            accounts, trackers, analytics scripts, or remote storage are required.
          </p>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {[
          "100% local storage",
          "No account required",
          "No tracking pixels",
          "No analytics SDKs",
          "No remote database",
          "Works offline"
        ].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-white/50 bg-white/60 px-4 py-3 text-sm dark:border-white/10 dark:bg-slate-950/20"
          >
            {item}
          </div>
        ))}
      </div>
      <Button variant="danger" onClick={() => void onReset()}>
        Reset Local Data
      </Button>
    </Card>
  );
}
