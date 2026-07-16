import { PageHeader } from "../components/PageHeader";
import { BackupManager } from "../components/BackupManager";
import { Card } from "../components/ui/card";
import { Select } from "../components/ui/select";
import { Switch } from "../components/ui/switch";
import { useAppStore } from "../stores/app-store";

export default function SettingsPage() {
  const settings = useAppStore((state) => state.settings);
  const setSettings = useAppStore((state) => state.setSettings);
  const exportBackup = useAppStore((state) => state.exportBackup);
  const importBackup = useAppStore((state) => state.importBackup);

  if (!settings) {
    return null;
  }

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Local Config"
        title="Tune the experience for your rhythm."
        description="Theme, privacy mode, week start, and backups live here."
      />

      <div className="grid gap-4">
        <Card className="space-y-4">
          <h2 className="font-display text-xl font-semibold">Appearance & Behavior</h2>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Theme</span>
            <Select
              value={settings.theme}
              onChange={(event) =>
                void setSettings({ theme: event.target.value as typeof settings.theme })
              }
            >
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </Select>
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Week Starts On</span>
            <Select
              value={settings.weekStartsOn}
              onChange={(event) =>
                void setSettings({
                  weekStartsOn: Number(event.target.value) as 0 | 1
                })
              }
            >
              <option value={1}>Monday</option>
              <option value={0}>Sunday</option>
            </Select>
          </label>
          <div className="space-y-3">
            <Switch
              checked={settings.notificationsEnabled}
              onCheckedChange={(checked) => void setSettings({ notificationsEnabled: checked })}
              label="Notifications"
              description="Local preference only. Add reminder plumbing later if you want it."
            />
            <Switch
              checked={settings.privacyMode}
              onCheckedChange={(checked) => void setSettings({ privacyMode: checked })}
              label="Privacy Mode"
              description="Hide some celebratory UI and keep the interface more discreet."
            />
          </div>
        </Card>
      </div>

      <BackupManager onExport={exportBackup} onImport={importBackup} />
    </section>
  );
}
