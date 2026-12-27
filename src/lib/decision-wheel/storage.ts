import type {
  WheelEntry,
  WheelSettings,
} from "./types";

import {
  MAX_ENTRIES,
  normalizeWeight,
} from "./utils";

const STORAGE_KEY = "playground-decision-wheel";
const STORAGE_EVENT = "wheel-options-change";

export const DEFAULT_OPTIONS = [
  "Clean something",
  "Apply to jobs",
  "Leetcode",
  "Do a certification",
  "Build your website",
  "Workout",
  "Play Bullet Echo",
  "Play Silksong",
  "Watch a movie",
  "Watch YouTube",
  "Drink water (free)",
  "Webtoon",
];

export function getDefaultSettings(): WheelSettings {
  return {
    text: DEFAULT_OPTIONS.join("\n"),
    mode: "simple",
    removeWinner: false,
    entries: DEFAULT_OPTIONS.map((label, index) => ({
      id: `default-${index}`,
      label,
      weight: 1,
    })),
    showConfetti: true,
    soundEnabled: true,
  };
}

const DEFAULT_SNAPSHOT = JSON.stringify(
  getDefaultSettings()
);

export function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

export function getSnapshot() {
  try {
    return (
      localStorage.getItem(STORAGE_KEY) ??
      DEFAULT_SNAPSHOT
    );
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

export function getServerSnapshot() {
  return DEFAULT_SNAPSHOT;
}

export function saveSettings(
  settings: WheelSettings
): boolean {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(settings)
    );

    window.dispatchEvent(new Event(STORAGE_EVENT));

    return true;
  } catch {
    return false;
  }
}

export function parseSettings(raw: string): WheelSettings {
  try {
    const parsed = JSON.parse(raw);

    if (
      parsed &&
      Array.isArray(parsed.entries)
    ) {
      const entries: WheelEntry[] = parsed.entries
        .slice(0, MAX_ENTRIES)
        .filter(
          (entry: WheelEntry) =>
            entry && typeof entry.label === "string"
        )
        .map((entry: WheelEntry, index: number) => ({
          id: `saved-${index}`,
          label: entry.label,
          weight: normalizeWeight(entry.weight),
        }));

      return {
        entries,
        text:
          typeof parsed.text === "string"
          ? parsed.text
          : entries.map((entry) => entry.label).join("\n"),
        mode:
          parsed.mode === "weighted"
          ? "weighted"
          : "simple",
        removeWinner: parsed.removeWinner === true,
        showConfetti: parsed.showConfetti !== false,
        soundEnabled: parsed.soundEnabled === true,
      };
    }
  } catch {
    // Previous versions stored plain text.
  }

  // Migrate previously saved options.
  return {
    text: raw,
    mode: "simple",
    removeWinner: false,
    showConfetti: true,
    soundEnabled: true,
    entries: raw
      .split("\n")
      .map((label) => label.trim())
      .filter(Boolean)
      .slice(0, MAX_ENTRIES)
      .map((label, index) => ({
        id: `legacy-${index}`,
        label,
        weight: 1,
      })),
  };
}