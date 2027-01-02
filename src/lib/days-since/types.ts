
export type CounterMode = "since" | "until";

export type CounterDisplay = "days" | "detailed";

export interface Counter {
  id: string;
  title: string;
  description: string;
  mode: CounterMode;
  targetDate: string;
  color: string;
  emoji: string;
  display: CounterDisplay;
  createdAt: string;
  updatedAt: string;
}

export type CounterInput = Pick<
  Counter,
  | "title"
  | "description"
  | "mode"
  | "targetDate"
  | "color"
  | "emoji"
  | "display"
>;

export interface TimeDifference {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMilliseconds: number;
  isComplete: boolean;
}

export type CounterFilter = "all" | CounterMode;

export type CounterSort =
  | "newest"
  | "oldest"
  | "title"
  | "manual";
