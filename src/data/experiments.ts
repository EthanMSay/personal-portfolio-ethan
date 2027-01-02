
import { Dices, CalendarDays } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Experiment = {
  slug: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  icon: LucideIcon;
};

export const experiments: Experiment[] = [
  {
    slug: "decision-wheel",
    title: "Decision Wheel",
    description: "Can't decide? Spin the wheel.",
    category: "Interactive Tool",
    technologies: ["React", "TypeScript", "Canvas"],
    icon: Dices,
  },
  {
    slug: "days-since",
    title: "Days Since",
    description:
      "Keep track of meaningful moments, milestones, and upcoming events with customizable counters.",
    category: "Interactive Tool",
    technologies: ["React", "TypeScript", "LocalStorage"],
    icon: CalendarDays,
  },
];
