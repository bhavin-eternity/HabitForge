/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

interface ImportMetaEnv {
  readonly VITE_TELEGRAM_CHANNEL_URL?: string;
  readonly VITE_GITHUB_REPO_URL?: string;
  readonly VITE_X_PROFILE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare global {
  interface Window {
    Telegram?: {
      WebApp?: {
        colorScheme?: "light" | "dark";
        themeParams?: Record<string, string>;
        initDataUnsafe?: Record<string, unknown>;
        viewportHeight?: number;
        ready?: () => void;
        expand?: () => void;
        enableClosingConfirmation?: () => void;
        isClosingConfirmationEnabled?: boolean;
        HapticFeedback?: {
          impactOccurred?: (style: "light" | "medium" | "heavy") => void;
          notificationOccurred?: (
            type: "success" | "warning" | "error"
          ) => void;
        };
        MainButton?: {
          isVisible?: boolean;
          setText?: (text: string) => void;
          show?: () => void;
          hide?: () => void;
        };
        BackButton?: {
          isVisible?: boolean;
          show?: () => void;
          hide?: () => void;
          onClick?: (handler: () => void) => void;
        };
      };
    };
  }
}

export {};
