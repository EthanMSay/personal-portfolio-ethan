
import type { Counter } from "./types";

const STORAGE_KEY = "days-since:counters:v1";

function isValidCounter(value: unknown): value is Counter {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const counter = value as Partial<Counter>;

  return (
    typeof counter.id === "string" &&
    typeof counter.title === "string" &&
    typeof counter.description === "string" &&
    typeof counter.targetDate === "string" &&
    Number.isFinite(Date.parse(counter.targetDate)) &&
    (counter.mode === "since" ||
      counter.mode === "until") &&
    typeof counter.color === "string" &&
    typeof counter.emoji === "string" &&
    (counter.display === "days" ||
      counter.display === "detailed") &&
    typeof counter.createdAt === "string" &&
    Number.isFinite(Date.parse(counter.createdAt)) &&
    typeof counter.updatedAt === "string" &&
    Number.isFinite(Date.parse(counter.updatedAt))
  );
}

export function loadCounters(): Counter[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return [];
    }

    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isValidCounter);
  } catch (error) {
    console.error("Failed to load counters:", error);
    return [];
  }
}

export function saveCounters(
  counters: Counter[]
): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(counters)
    );

    return true;
  } catch (error) {
    console.error("Failed to save counters:", error);
    return false;
  }
}
