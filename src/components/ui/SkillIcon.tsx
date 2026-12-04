import type { IconType } from "react-icons";

import {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiSpringboot,
  SiPytorch,
  SiPandas,
  SiNumpy,
  SiSelenium,
  SiGit,
  SiGithub,
  SiVercel,
  SiLinux,
} from "react-icons/si";

import { FaJava, FaDatabase } from "react-icons/fa";
import { Brain, Code2, Terminal } from "lucide-react";

const skillIcons: Record<
  string,
  { icon: IconType; color?: string }
> = {
  Python: { icon: SiPython, color: "#3776AB" },
  "C++": { icon: SiCplusplus, color: "#00599C" },
  Java: { icon: FaJava, color: "#E76F00" },
  JavaScript: { icon: SiJavascript, color: "#D4B900" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  SQL: { icon: FaDatabase, color: "#64748B" },

  React: { icon: SiReact, color: "#149ECA" },
  "Next.js": { icon: SiNextdotjs },
  HTML: { icon: SiHtml5, color: "#E34F26" },
  CSS: { icon: SiCss, color: "#1572B6" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "Spring Boot": { icon: SiSpringboot, color: "#6DB33F" },

  PyTorch: { icon: SiPytorch, color: "#EE4C2C" },
  Pandas: { icon: SiPandas },
  NumPy: { icon: SiNumpy, color: "#4DABCF" },
  Selenium: { icon: SiSelenium, color: "#43B02A" },

  Git: { icon: SiGit, color: "#F05032" },
  GitHub: { icon: SiGithub },
  Vercel: { icon: SiVercel },
  Linux: { icon: SiLinux },
};

export default function SkillIcon({
  skill,
}: {
  skill: string;
}) {
  const entry = skillIcons[skill];

  if (entry) {
    const Icon = entry.icon;

    return (
      <Icon
        size={16}
        style={{ color: entry.color }}
        aria-hidden="true"
        className="shrink-0"
      />
    );
  }

  if (skill === "Machine Learning") {
    return <Brain size={16} aria-hidden="true" />;
  }

  if (skill === "Cursor" || skill === "OpenClaw") {
    return <Terminal size={16} aria-hidden="true" />;
  }

  return <Code2 size={16} aria-hidden="true" />;
}