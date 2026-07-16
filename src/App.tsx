import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./layouts/AppShell";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { LoadingScreen } from "./components/LoadingScreen";
import { useAppBootstrap } from "./hooks/useAppBootstrap";

const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const HabitsPage = lazy(() => import("./pages/HabitsPage"));
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));
const CalendarPage = lazy(() => import("./pages/CalendarPage"));
const FocusPage = lazy(() => import("./pages/FocusPage"));
const PrivacyPage = lazy(() => import("./pages/PrivacyPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

export default function App() {
  const { status, error } = useAppBootstrap();

  if (status === "loading" || status === "idle") {
    return <LoadingScreen label="Forging your offline workspace..." />;
  }

  if (status === "error") {
    return (
      <LoadingScreen
        label={error ?? "Something went wrong while loading local data."}
        tone="error"
      />
    );
  }

  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingScreen label="Loading page..." />}>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<DashboardPage />} />
            <Route path="/habits" element={<HabitsPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/focus" element={<FocusPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
