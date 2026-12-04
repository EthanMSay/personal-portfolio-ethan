export type ProjectCategory =
  | "Web Development"
  | "AI / Machine Learning"
  | "Software Engineering"
  | "Data Engineering"
  | "Cybersecurity"
  | "Other";

export interface Project {
  slug: string;
  title: string;
  description: string;
  overview: string;
  category: ProjectCategory;
  technologies: string[];
  year: number;
  featured: boolean;

  image: string;
  imageAlt: string;
  backgroundColor?: string;
  gallery?: string[];

  role?: string;
  challenges?: string[];
  highlights?: string[];

  links?: {
    github?: string;
    live?: string;
    demo?: string;
  };
}