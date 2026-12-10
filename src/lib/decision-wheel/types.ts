export type WheelEntry = {
  id: string;
  label: string;
  weight: number;
};

export type WheelMode = "simple" | "weighted";

export type WheelSegment = {
  entry: WheelEntry;
  startAngle: number;
  endAngle: number;
  probability: number;
};

export type WheelSettings = {
  text: string;
  entries: WheelEntry[];
  mode: WheelMode;
  removeWinner: boolean;
  showConfetti: boolean;
  soundEnabled: boolean;
};