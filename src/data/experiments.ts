export type Experiment = {
  slug: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
};

export const experiments: Experiment[] = [
  {
    slug: "decision-wheel",
    title: "Decision Wheel",
    description:
      "Can't decide? Spin the wheel.",
    category: "Interactive Tool",
    technologies: ["React", "TypeScript", "Canvas"],
  },
];