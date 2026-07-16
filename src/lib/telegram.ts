import type { ThemeMode } from "../types/models";

export function getTelegramWebApp() {
  return window.Telegram?.WebApp;
}

export function isTelegramEnvironment() {
  return Boolean(getTelegramWebApp());
}

export function initTelegram() {
  const webApp = getTelegramWebApp();
  webApp?.ready?.();
  webApp?.expand?.();
  webApp?.enableClosingConfirmation?.();
}

export function getTelegramPreferredTheme(): ThemeMode | null {
  const colorScheme = getTelegramWebApp()?.colorScheme;

  if (colorScheme === "light" || colorScheme === "dark") {
    return colorScheme;
  }

  return null;
}

export function applyTelegramThemeCssVars() {
  const webApp = getTelegramWebApp();

  if (!webApp?.themeParams) {
    return;
  }

  const root = document.documentElement;
  const params = webApp.themeParams;
  const bgColor = params.bg_color ?? params.secondary_bg_color;
  const textColor = params.text_color;
  const hintColor = params.hint_color;
  const buttonColor = params.button_color;

  if (bgColor) {
    root.style.setProperty("--canvas", hexToHsl(bgColor));
  }

  if (textColor) {
    root.style.setProperty("--ink", hexToHsl(textColor));
  }

  if (hintColor) {
    root.style.setProperty("--muted", hexToHsl(hintColor));
  }

  if (buttonColor) {
    root.style.setProperty("--accent", hexToHsl(buttonColor));
  }
}

export function triggerHaptic(kind: "light" | "medium" | "heavy" = "light") {
  getTelegramWebApp()?.HapticFeedback?.impactOccurred?.(kind);
}

function hexToHsl(hex: string) {
  const sanitized = hex.replace("#", "");
  const chunk =
    sanitized.length === 3
      ? sanitized
          .split("")
          .map((char) => `${char}${char}`)
          .join("")
      : sanitized;
  const red = Number.parseInt(chunk.slice(0, 2), 16) / 255;
  const green = Number.parseInt(chunk.slice(2, 4), 16) / 255;
  const blue = Number.parseInt(chunk.slice(4, 6), 16) / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  let hue = 0;
  let saturation = 0;
  const lightness = (max + min) / 2;
  const delta = max - min;

  if (delta !== 0) {
    saturation =
      lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);

    switch (max) {
      case red:
        hue = (green - blue) / delta + (green < blue ? 6 : 0);
        break;
      case green:
        hue = (blue - red) / delta + 2;
        break;
      default:
        hue = (red - green) / delta + 4;
        break;
    }

    hue /= 6;
  }

  return `${Math.round(hue * 360)} ${Math.round(saturation * 100)}% ${Math.round(
    lightness * 100
  )}%`;
}
