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
    description: "Can't decide what to eat?",
    options: [
      "Pizza",
      "Sushi",
      "Burgers",
      "Tacos",
      "Pasta",
      "Korean BBQ",
      "Ramen",
      "Sandwiches",
    ],
  },
  {
    id: "yes-no",
    name: "Yes or No",
    description: "Leave the decision to chance.",
    options: ["Yes", "No"],
  },
  {
    id: "coin-flip",
    name: "Coin Flip",
    description: "A classic fifty-fifty decision.",
    options: ["Heads", "Tails"],
  },
  {
    id: "dice-roll",
    name: "Dice Roll",
    description: "Roll a six-sided die.",
    options: ["1", "2", "3", "4", "5", "6"],
  },
  {
    id: "movie-night",
    name: "Movie Night",
    description: "Choose something to watch.",
    options: [
      "Action",
      "Comedy",
      "Horror",
      "Romance",
      "Sci-Fi",
      "Thriller",
      "Animation",
      "Drama",
    ],
  },
  {
    id: "workout",
    name: "Workout",
    description: "Decide what to train today.",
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