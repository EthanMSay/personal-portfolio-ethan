export interface Experience {
  id: string;
  company: string;
  role: string;
  period?: string;
  location?: string;
  description: string;
  highlights: string[];
  technologies: string[];
  website?: string;
}