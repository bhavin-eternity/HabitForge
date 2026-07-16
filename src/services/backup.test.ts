import { describe, expect, it } from "vitest";
import { validateBackup } from "./backup";
import type { BackupBundle } from "../types/models";

const validBackup: BackupBundle = {
  version: 1,
  exportedAt: "2026-07-16T00:00:00.000Z",
  habits: [],
  dailyLogs: [],
  moods: [],
  achievements: [],
  settings: {
    id: "app",
    theme: "system",
    notificationsEnabled: false,
    weekStartsOn: 1,
    privacyMode: false,
    socialLinks: {
      telegram: "",
      github: "",
      x: ""
    }
  }
};

describe("backup validation", () => {
  it("accepts a valid backup bundle", () => {
    expect(validateBackup(validBackup)).toEqual(validBackup);
  });

  it("rejects unsupported backup versions", () => {
    expect(() =>
      validateBackup({ ...validBackup, version: 2 } as unknown as BackupBundle)
    ).toThrow("Unsupported backup version.");
  });
});
