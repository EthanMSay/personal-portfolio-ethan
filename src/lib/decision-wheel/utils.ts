import type {
  WheelEntry,
  WheelSegment,
  WheelMode,
  WheelSettings,
} from "./types";

export const TAU = Math.PI * 2;
export const MAX_ENTRIES = 50;
export const MAX_WEIGHT = 100;

export function createEntry(
  label: string,
  weight = 1
): WheelEntry {
  return {
    id: crypto.randomUUID(),
    label,
    weight,
  };
}

export function normalizeWeight(weight: number) {
  if (!Number.isFinite(weight)) return 1;

  return Math.max(
    1,
    Math.min(MAX_WEIGHT, Math.round(weight))
  );
}

export function parseEntries(
  text: string,
  previous: WheelEntry[] = []
): WheelEntry[] {
  const available = [...previous];

  return text
    .split("\n")
    .map((label) => label.trim())
    .filter(Boolean)
    .slice(0, MAX_ENTRIES)
    .map((label) => {
      const index = available.findIndex(
        (entry) => entry.label === label
      );

      if (index !== -1) {
        return available.splice(index, 1)[0];
      }

      return createEntry(label);
    });
}

export function getActiveEntries(
  entries: WheelEntry[],
  mode: WheelMode
): WheelEntry[] {
  return entries
    .filter((entry) => entry.label.trim() !== "")
    .map((entry) => ({
      ...entry,
      label: entry.label.trim(),
      weight:
        mode === "simple"
          ? 1
          : normalizeWeight(entry.weight),
    }));
}

export function getTotalWeight(entries: WheelEntry[]) {
  return entries.reduce(
    (total, entry) => total + entry.weight,
    0
  );
}

export function getSegments(
  entries: WheelEntry[]
): WheelSegment[] {
  const total = getTotalWeight(entries);

  if (total <= 0) return [];

  let currentAngle = 0;

  return entries.map((entry) => {
    const probability = entry.weight / total;
    const segmentAngle = probability * TAU;

    const segment = {
      entry,
      startAngle: currentAngle,
      endAngle: currentAngle + segmentAngle,
      probability,
    };

    currentAngle += segmentAngle;

    return segment;
  });
}

export function selectWinner(entries: WheelEntry[]) {
  const total = getTotalWeight(entries);

  if (total <= 0 || entries.length === 0) {
    return -1;
  }

  let random = Math.random() * total;

  for (let i = 0; i < entries.length; i++) {
    random -= entries[i].weight;

    if (random < 0) {
      return i;
    }
  }

  return entries.length - 1;
}

export function shuffleEntries(
  entries: WheelEntry[]
): WheelEntry[] {
  const shuffled = [...entries];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(
      Math.random() * (i + 1)
    );

    [shuffled[i], shuffled[j]] = [
      shuffled[j],
      shuffled[i],
    ];
  }

  return shuffled;
}

export function getRandomLandingAngle(
  segment: WheelSegment
): number {
  const segmentAngle =
    segment.endAngle - segment.startAngle;

  // Avoid landing exactly on a segment boundary.
  const padding = segmentAngle * 0.05;

  return (
    segment.startAngle +
    padding +
    Math.random() * (segmentAngle - padding * 2)
  );
}

export function getPointerSegmentIndex(
  segments: WheelSegment[],
  angle: number
): number {
  const pointerAngle =
    ((-Math.PI / 2 - angle) % TAU + TAU) % TAU;

  return segments.findIndex(
    (segment) =>
      pointerAngle >= segment.startAngle &&
      pointerAngle < segment.endAngle
  );
}

export function areSettingsEqual(
  first: WheelSettings,
  second: WheelSettings
): boolean {
  return (
    first.text === second.text &&
    first.mode === second.mode &&
    first.removeWinner === second.removeWinner &&
    first.showConfetti === second.showConfetti &&
    first.soundEnabled === second.soundEnabled &&
    first.entries.length === second.entries.length &&
    first.entries.every((entry, index) => {
      const other = second.entries[index];

      return (
        entry.label === other.label &&
        entry.weight === other.weight
      );
    })
  );
}