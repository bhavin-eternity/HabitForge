import { Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { BottomNav } from "./BottomNav";
import { SocialLinks } from "../components/SocialLinks";
import { useAppStore } from "../stores/app-store";
import { Card } from "../components/ui/card";
import { isTelegramEnvironment } from "../lib/telegram";

const routeTitles: Record<string, string> = {
  "/": "Dashboard",
  "/habits": "Habits",
  "/analytics": "Analytics",
  "/calendar": "Calendar",
  "/focus": "Focus",
  "/privacy": "Privacy",
  "/settings": "Settings"
};

export function AppShell() {
  const location = useLocation();
  const settings = useAppStore((state) => state.settings);
  const celebration = useAppStore((state) => state.celebration);
  const lastUnlockedAchievement = useAppStore((state) => state.lastUnlockedAchievement);
  const dismissCelebration = useAppStore((state) => state.dismissCelebration);
  const [viewport, setViewport] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setViewport({ width: window.innerWidth, height: window.innerHeight });
    const handler = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  useEffect(() => {
    if (!celebration) {
      return;
    }

    const timeout = window.setTimeout(() => dismissCelebration(), 3200);
    return () => window.clearTimeout(timeout);
  }, [celebration, dismissCelebration]);

  return (
    <div className="relative min-h-screen px-4 pb-28 pt-5 sm:px-6 lg:px-8">
      {celebration && viewport.width > 0 ? (
        <Confetti
          width={viewport.width}
          height={viewport.height}
          numberOfPieces={180}
          recycle={false}
        />
      ) : null}
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="rounded-[1.6rem] bg-accent/12 p-3 text-accent shadow-card">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                Offline-First
              </p>
              <h1 className="font-display text-2xl font-semibold">HabitForge</h1>
            </div>
          </div>
          <div className="text-sm text-muted">
            <span className="rounded-full border border-white/50 bg-white/65 px-4 py-2 dark:border-white/10 dark:bg-slate-950/25">
              {routeTitles[location.pathname] ?? "Workspace"}
            </span>
            <span className="ml-3 rounded-full border border-white/50 bg-white/65 px-4 py-2 dark:border-white/10 dark:bg-slate-950/25">
              {isTelegramEnvironment() ? "Telegram Mini App" : "Standalone PWA"}
            </span>
          </div>
        </header>

        {lastUnlockedAchievement ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Card className="border-accent/30 bg-accent/10">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Achievement Unlocked
              </p>
              <p className="mt-2 font-display text-2xl font-semibold">
                {lastUnlockedAchievement.title}
              </p>
              <p className="mt-2 text-sm text-muted">{lastUnlockedAchievement.description}</p>
            </Card>
          </motion.div>
        ) : null}

        <Outlet />

        <footer className="mt-8 space-y-4 rounded-[2rem] border border-white/50 bg-white/55 px-5 py-5 shadow-card backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/20">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-lg font-semibold">Connect with me</p>
              <p className="mt-1 text-sm text-muted">
                Telegram, GitHub, and X links for reaching you directly.
              </p>
            </div>
            {settings ? <SocialLinks links={settings.socialLinks} /> : null}
          </div>
        </footer>
      </div>
      <BottomNav />
    </div>
  );
}
