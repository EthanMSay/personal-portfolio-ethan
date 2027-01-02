
import type {
  Counter,
  CounterInput,
  CounterMode,
  CounterSort,
  TimeDifference,
} from "./types";

const SECOND = 1000;
const MINUTE = SECOND * 60;
const HOUR = MINUTE * 60;
const DAY = HOUR * 24;

export const DEFAULT_COUNTER_INPUT: CounterInput = {
  title: "",
  description: "",
  mode: "since",
  targetDate: "",
  color: "#4d609d",
  emoji: "📅",
  display: "days",
};

export function getTimeDifference(
  targetDate: string,
  mode: CounterMode,
  now: number = Date.now()
): TimeDifference {
  const target = new Date(targetDate).getTime();

  const difference = Number.isFinite(target)
    ? mode === "since"
      ? now - target
      : target - now
    : 0;

  const totalMilliseconds = Math.max(0, difference);

  return {
    days: Math.floor(totalMilliseconds / DAY),
    hours: Math.floor((totalMilliseconds % DAY) / HOUR),
    minutes: Math.floor(
      (totalMilliseconds % HOUR) / MINUTE
    ),
    seconds: Math.floor(
      (totalMilliseconds % MINUTE) / SECOND
    ),
    totalMilliseconds,
    isComplete:
      mode === "until" &&
      Number.isFinite(target) &&
      now >= target,
  };
}

export function createCounter(
  input: CounterInput
): Counter {
  const now = new Date().toISOString();

  return {
    ...input,
    id: crypto.randomUUID(),
    targetDate: new Date(input.targetDate).toISOString(),
    createdAt: now,
    updatedAt: now,
  };
}

export function updateCounter(
  counter: Counter,
  input: CounterInput
): Counter {
  return {
    ...counter,
    ...input,
    targetDate: new Date(input.targetDate).toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function resetCounter(
  counter: Counter
): Counter {
  if (counter.mode !== "since") {
    return counter;
  }

  const now = new Date().toISOString();

  return {
    ...counter,
    targetDate: now,
    updatedAt: now,
  };
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

export function toDateTimeLocal(
  date: Date = new Date()
): string {
  const offset = date.getTimezoneOffset() * MINUTE;

  return new Date(date.getTime() - offset)
    .toISOString()
    .slice(0, 16);
}

export function sortCounters(
  counters: Counter[],
  sort: CounterSort
): Counter[] {
  const result = [...counters];

  switch (sort) {
    case "newest":
      return result.sort(
        (a, b) =>
          Date.parse(b.createdAt) -
          Date.parse(a.createdAt)
      );

    case "oldest":
      return result.sort(
        (a, b) =>
          Date.parse(a.createdAt) -
          Date.parse(b.createdAt)
      );

    case "title":
      return result.sort((a, b) =>
        a.title.localeCompare(b.title)
      );

    case "manual":
    default:
      return result;
  }
}
