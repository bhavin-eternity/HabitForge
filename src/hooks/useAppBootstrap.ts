import { useEffect } from "react";
import { useAppStore } from "../stores/app-store";
import { applyTelegramThemeCssVars, getTelegramPreferredTheme, initTelegram } from "../lib/telegram";

export function useAppBootstrap() {
  const status = useAppStore((state) => state.status);
  const error = useAppStore((state) => state.error);
  const settings = useAppStore((state) => state.settings);
  const loadApp = useAppStore((state) => state.loadApp);
  const setSettings = useAppStore((state) => state.setSettings);

  useEffect(() => {
    initTelegram();
    applyTelegramThemeCssVars();

    void loadApp();
  }, [loadApp]);

  useEffect(() => {
    if (!settings) {
      return;
    }

    const telegramTheme = getTelegramPreferredTheme();

    if (telegramTheme && settings.theme === "system") {
      void setSettings({ theme: telegramTheme });
    }
  }, [settings, setSettings]);

  return { status, error };
}
