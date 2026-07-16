# HabitForge

HabitForge is an offline-first habit tracker built as a Telegram Mini App, standalone web app, and installable PWA. All user data stays on-device in IndexedDB via Dexie.

## Stack

- React 19
- TypeScript
- Vite
- TailwindCSS
- Zustand
- Dexie
- React Router
- Framer Motion
- Recharts
- `vite-plugin-pwa`

## Features

- Offline-first daily habit tracking with instant toggle updates
- Habit CRUD, archive, restore, and duplicate flows
- XP, levels, streaks, achievements, and celebratory feedback
- Mood tracking with lightweight local insights
- Analytics charts, GitHub-style heatmap, calendar view, and focus mode
- JSON export/import backup flow
- Telegram-aware shell with graceful browser fallback
- Footer buttons for Telegram channel, GitHub repo, and X profile

## Social Links

You can configure the Telegram, GitHub, and X buttons in either of these ways:

1. Set `VITE_TELEGRAM_CHANNEL_URL`, `VITE_GITHUB_REPO_URL`, and `VITE_X_PROFILE_URL` in your local env before first launch.
2. Open the in-app `Settings` page and paste your links there. They are stored locally in the app settings table.

## Getting Started

```bash
npm install
npm run dev
```

Open the app in a browser for standalone mode, or inside Telegram for Mini App behavior.

## Verification

```bash
npm run test
npm run build
```

## Project Structure

```text
src/
  components/
  db/
  hooks/
  layouts/
  lib/
  pages/
  services/
  stores/
  test/
  types/
```

## Deployment

Deploy to Vercel as a standard Vite application. The PWA manifest and service worker are configured in `vite.config.ts`.
