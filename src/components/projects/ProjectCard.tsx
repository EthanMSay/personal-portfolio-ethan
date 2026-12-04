import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({
  project,
  index,
}: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block"
    >
      {/* Project image */}
      <div
        className="relative aspect-[16/10] overflow-hidden
                   rounded-xl"
        style={{
          backgroundColor:
            project.backgroundColor || "var(--surface)",
        }}
      >
        <div className="absolute inset-0 p-6 sm:p-8">
          <div className="relative h-full w-full
                          overflow-hidden rounded-md shadow-lg
                          transition-transform duration-500
                          group-hover:scale-105
                          motion-reduce:transform-none">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Project information */}
      <div className="pt-5">
        <p className="font-mono text-xs uppercase
                      tracking-wider text-muted">
          {String(index + 1).padStart(2, "0")} /{" "}
          {project.category}
        </p>

        <div className="mt-2 flex items-center
                        justify-between gap-4">
          <h3 className="text-2xl font-semibold
                         tracking-tight">
            {project.title}
          </h3>

          <ArrowUpRight
            size={22}
            className="shrink-0 transition-transform
                       group-hover:-translate-y-1
                       group-hover:translate-x-1"
          />
        </div>

        <p className="mt-2 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        {/* Technology tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-border
                         px-3 py-1 font-mono text-xs
                         text-muted"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}