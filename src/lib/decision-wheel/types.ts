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

export type WheelTemplate = {
  id: string;
  name: string;
  description: string;
  options: readonly string[];
};

export type SavedWheel = {
  id: string;
  name: string;
  settings: WheelSettings;
  createdAt: number;
  updatedAt: number;
};

export type WheelLibrary = {
  activeWheelId: string | null;
  activeTemplateId: string | null;
  wheels: SavedWheel[];
};