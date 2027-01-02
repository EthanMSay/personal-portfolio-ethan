import type {
  WheelTemplate,
  WheelSettings,
} from "./types";

import { DEFAULT_OPTIONS } from "./storage";

export const WHEEL_TEMPLATES: readonly WheelTemplate[] = [
  {
    id: "productivity",
    name: "Productivity",
    description: "Decide what to do with your time.",
    options: DEFAULT_OPTIONS,
  },
  {
    id: "food",
    name: "Food Picker",
    description: "Nom nom nom nom nom nom u thicc boi",
    options: [
      "Sweetgreen",
      "Chipotle",
      "Cook smth at home",
      "KBBQ",
      "Ramen",
      "Sandwiches",
    ],
  },
  {
    id: "yes-no",
    name: "Yes or No",
    description: "yay or nay",
    options: ["Yes", "No"],
  },
  {
    id: "coin-flip",
    name: "Coin Flip",
    description: "mhm",
    options: ["Heads", "Tails"],
  },
  {
    id: "d4",
    name: "d4",
    description: "d4",
    options: ["1", "2", "3", "4"],
  },
  {
    id: "d6",
    name: "d6",
    description: "d6",
    options: ["1", "2", "3", "4", "5", "6"],
  },
  {
    id: "d8",
    name: "d8",
    description: "d8",
    options: ["1", "2", "3", "4", "5", "6", "7", "8"],
  },
  {
    id: "d10",
    name: "d10",
    description: "d10",
    options: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
  },
  {
    id: "d12",
    name: "d12",
    description: "d12",
    options: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
  },
  {
    id: "d20",
    name: "d20",
    description: "d20",
    options: ["nat 1 :(", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "nat 20 :)"],
  },
  {
    id: "d100",
    name: "d100",
    description: "d100",
    options: Array.from({ length: 100 }, (_, i) => (i + 1).toString()),
  },
  {
    id: "workout",
    name: "Workout",
    description: "Decide what to train today. u prob should have a schedule instead lol",
    options: [
      "Chest",
      "Back",
      "Legs",
      "Shoulders",
      "Arms",
      "Cardio",
      "Rest",
    ],
  },
  {
    id: "blank",
    name: "Blank Wheel",
    description: "Start from scratch.",
    options: [],
  },
];

export function getTemplateSettings(
  template: WheelTemplate
): WheelSettings {
  return {
    text: template.options.join("\n"),
    entries: template.options.map((label, index) => ({
      id: `${template.id}-${index}`,
      label,
      weight: 1,
    })),
    mode: "simple",
    removeWinner: false,
    showConfetti: true,
    soundEnabled: true,
  };
}