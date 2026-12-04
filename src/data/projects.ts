import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "blithe-dental",
    title: "Blithe Dental",

    description:
      "A responsive website for a dental practice.",

    overview:
      "Designed and developed a modern website for Blithe Dental, providing patients with information about the practice, dental services, patient forms, and access to the patient portal.",

    category: "Web Development",

    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Vercel",
    ],

    year: 2026,
    featured: true,

    image: "/images/projects/blithe-dental/cover.png",
    imageAlt: "Blithe Dental website homepage",
    backgroundColor: "#D5DDCF",

    role: "Web Developer",

    highlights: [
      "Responsive design for desktop and mobile devices",
      "Patient portal integration",
      "Digital patient forms",
      "Reusable React components",
    ],
  },

  {
    slug: "say-flwrks",
    title: "SAY FLWRKS",

    description:
      "A creative portfolio website for a floral designer.",

    overview:
      "Designed and developed a photography-focused portfolio website to showcase floral arrangements, personal work, and creative projects.",

    category: "Web Development",

    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Vercel",
    ],

    year: 2026,
    featured: true,

    image: "/images/projects/say-flwrks/cover.png",
    imageAlt: "SAY FLWRKS portfolio homepage",
    backgroundColor: "#E5D4D0",

    role: "Web Developer",

    highlights: [
      "Responsive photography galleries",
      "Custom typography and visual identity",
      "Image optimization",
      "Interactive image hover effects",
    ],
  },
];

export const featuredProjects = projects.filter(
  (project) => project.featured
);

export function getProjectBySlug(slug: string) {
  return projects.find(
    (project) => project.slug === slug
  );
}