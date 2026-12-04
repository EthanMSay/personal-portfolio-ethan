import type { Metadata } from "next";
import ProjectGrid from "@/components/projects/ProjectGrid";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects | Ethan Say",
  description: "A collection of my software engineering projects.",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-20">

      <div className="mb-16">
        <p className="mb-4 font-mono text-sm text-accent">
          PORTFOLIO / WORK
        </p>

        <h1 className="text-5xl font-semibold tracking-tight
                       sm:text-7xl">
          Projects.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted">
          A collection of projects I&apos;ve worked on,
          ranging from web development to artificial
          intelligence and software engineering.
        </p>
      </div>

      <div className="mb-8 flex items-center justify-between
                      border-t border-border pt-6">

        <span className="font-mono text-sm text-muted">
          ALL PROJECTS
        </span>

        <span className="font-mono text-sm text-muted">
          {String(projects.length).padStart(2, "0")}
        </span>

      </div>

      <ProjectGrid projects={projects} />

    </main>
  );
}