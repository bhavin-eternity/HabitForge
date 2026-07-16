import { PageHeader } from "../components/PageHeader";
import { PrivacyCard } from "../components/PrivacyCard";
import { BackupManager } from "../components/BackupManager";
import { useAppStore } from "../stores/app-store";

export default function PrivacyPage() {
  const exportBackup = useAppStore((state) => state.exportBackup);
  const importBackup = useAppStore((state) => state.importBackup);
  const resetData = useAppStore((state) => state.resetData);

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Privacy"
        title="Everything meaningful stays on this device."
        description="No servers, no trackers, and no account layer between you and your data."
      />

      <PrivacyCard onReset={resetData} />
      <BackupManager onExport={exportBackup} onImport={importBackup} />
    </section>
  );
}
