import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectGrid from "@/components/projects/ProjectGrid";
import { featuredProjects } from "@/data/projects";

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-24"
    >
      <div className="border-t border-border pt-10">

        <div className="mb-10 flex flex-wrap items-center
                        justify-between gap-4">

          <div className="flex items-center gap-4">
            <span className="font-mono text-sm text-accent">
              01 /
            </span>

            <h2 className="text-3xl font-semibold tracking-tight">
              Selected work.
            </h2>
          </div>

          <Link
            href="/projects"
            className="group flex items-center gap-2
                       text-sm text-muted hover:text-foreground"
          >
            All projects

            <ArrowRight
              size={16}
              className="transition-transform
                         group-hover:translate-x-1"
            />
          </Link>

        </div>

        <ProjectGrid projects={featuredProjects} />

      </div>
    </section>
  );
}