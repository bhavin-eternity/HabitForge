import type { ChangeEvent } from "react";
import { Download, Upload } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { validateBackup } from "../services/backup";
import type { BackupBundle } from "../types/models";

interface BackupManagerProps {
  onExport: () => Promise<void>;
  onImport: (bundle: BackupBundle) => Promise<void>;
}

export function BackupManager({ onExport, onImport }: BackupManagerProps) {
  const handleImport = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const contents = await file.text();
    const parsed = JSON.parse(contents) as unknown;
    const bundle = validateBackup(parsed);
    await onImport(bundle);
    event.target.value = "";
  };

  return (
    <Card className="space-y-4">
      <div>
        <h2 className="font-display text-xl font-semibold">Backup & Restore</h2>
        <p className="mt-1 text-sm text-muted">
          Export everything into a single JSON file or bring it back later.
        </p>
      </div>
      <div className="flex flex-col gap-3 md:flex-row">
        <Button iconLeft={<Download className="h-4 w-4" />} onClick={() => void onExport()}>
          Export JSON Backup
        </Button>
        <label className="inline-flex cursor-pointer">
          <span className="sr-only">Import backup</span>
          <input className="hidden" type="file" accept="application/json" onChange={(event) => void handleImport(event)} />
          <span className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-white/50 bg-white/70 px-4 text-sm font-medium text-ink dark:border-white/10 dark:bg-slate-950/30">
            <Upload className="h-4 w-4" />
            Import Backup
          </span>
        </label>
      </div>
    </Card>
  );
}
