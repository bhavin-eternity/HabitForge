import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

export function InstallPrompt() {
  const [event, setEvent] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handler = (nextEvent: Event) => {
      nextEvent.preventDefault();
      setEvent(nextEvent as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  if (!event) {
    return null;
  }

  return (
    <Card className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h2 className="font-display text-xl font-semibold">Install HabitForge</h2>
        <p className="mt-1 text-sm text-muted">
          Pin the app to your home screen for faster, full-screen offline check-ins.
        </p>
      </div>
      <Button
        iconLeft={<Download className="h-4 w-4" />}
        onClick={() => void event.prompt()}
      >
        Install PWA
      </Button>
    </Card>
  );
}
