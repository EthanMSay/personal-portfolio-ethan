import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Suspense } from "react";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
} from "lucide-react";

import {
  projects,
  getProjectBySlug,
} from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} | Ethan Say`,
    description: project.description,
  };
}

export default function ProjectPage({
  params,
}: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectLoading />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex(
    (item) => item.slug === slug
  );

  const nextProject =
    projects[(currentIndex + 1) % projects.length];

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">

      {/* Back navigation */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm
                   text-muted transition-colors
                   hover:text-foreground"
      >
        <ArrowLeft size={16} />
        All projects
      </Link>

      {/* Project introduction */}
      <section className="pb-12 pt-12">

        <p className="font-mono text-sm uppercase
                      tracking-wider text-accent">
          {project.category} / {project.year}
        </p>

        <h1 className="mt-5 text-5xl font-semibold
                       tracking-tight sm:text-7xl">
          {project.title}.
        </h1>

        <p className="mt-5 max-w-2xl text-xl text-muted">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-6 flex flex-wrap gap-2">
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

        {/* External links */}
        <div className="mt-8 flex flex-wrap gap-4">

          {project.links?.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2
                         rounded-lg bg-foreground px-5 py-3
                         text-sm font-medium text-background
                         hover:opacity-80"
            >
              Visit website
              <ArrowUpRight size={16} />
            </a>
          )}

          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2
                         rounded-lg border border-border
                         px-5 py-3 text-sm font-medium
                         hover:bg-surface"
            >
              Source code
              <ArrowUpRight size={16} />
            </a>
          )}

        </div>
      </section>

      {/* Cover image */}
      <div
        className="overflow-hidden rounded-2xl p-5
                   sm:p-10 lg:p-16"
        style={{
          backgroundColor:
            project.backgroundColor || "var(--surface)",
        }}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1600}
          height={900}
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="h-auto w-full rounded-lg shadow-xl"
          priority
        />
      </div>

      {/* Project metadata */}
      <section className="grid grid-cols-2 gap-8
                          border-b border-border py-10
                          sm:grid-cols-3">

        {project.role && (
          <div>
            <p className="font-mono text-xs text-muted">
              ROLE
            </p>
            <p className="mt-2 font-medium">
              {project.role}
            </p>
          </div>
        )}

        <div>
          <p className="font-mono text-xs text-muted">
            YEAR
          </p>
          <p className="mt-2 font-medium">
            {project.year}
          </p>
        </div>

        <div>
          <p className="font-mono text-xs text-muted">
            CATEGORY
          </p>
          <p className="mt-2 font-medium">
            {project.category}
          </p>
        </div>

      </section>

      {/* Overview */}
      <section className="grid gap-6 border-b
                          border-border py-14
                          md:grid-cols-[1fr_2fr]">

        <h2 className="text-2xl font-semibold tracking-tight">
          Overview.
        </h2>

        <p className="text-lg leading-relaxed text-muted">
          {project.overview}
        </p>

      </section>

      {/* Key features */}
      {project.highlights && (
        <section className="grid gap-6 border-b
                            border-border py-14
                            md:grid-cols-[1fr_2fr]">

          <h2 className="text-2xl font-semibold tracking-tight">
            Key features.
          </h2>

          <ul className="space-y-4">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3
                           leading-relaxed text-muted"
              >
                <Check
                  size={18}
                  className="mt-1 shrink-0 text-accent"
                />
                {highlight}
              </li>
            ))}
          </ul>

        </section>
      )}

      {/* Challenges */}
      {project.challenges && (
        <section className="grid gap-6 border-b
                            border-border py-14
                            md:grid-cols-[1fr_2fr]">

          <h2 className="text-2xl font-semibold tracking-tight">
            Challenges.
          </h2>

          <div className="space-y-5">
            {project.challenges.map((challenge) => (
              <p
                key={challenge}
                className="leading-relaxed text-muted"
              >
                {challenge}
              </p>
            ))}
          </div>

        </section>
      )}

      {/* Project gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="border-b border-border py-14">

          <h2 className="mb-8 text-2xl font-semibold
                         tracking-tight">
            Gallery.
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {project.gallery.map((image, index) => (
              <div
                key={image}
                className="overflow-hidden rounded-xl
                           border border-border bg-surface"
              >
                <Image
                  src={image}
                  alt={`${project.title} screenshot ${index + 1}`}
                  width={1200}
                  height={800}
                  className="h-auto w-full"
                />
              </div>
            ))}
          </div>

        </section>
      )}

      {/* Next project */}
      {projects.length > 1 && (
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group flex items-center justify-between
                     gap-4 py-14"
        >
          <div>
            <p className="font-mono text-xs text-muted">
              NEXT PROJECT
            </p>

            <h2 className="mt-3 text-3xl font-semibold
                           tracking-tight sm:text-4xl">
              {nextProject.title}.
            </h2>
          </div>

          <ArrowRight
            size={32}
            className="shrink-0 transition-transform
                       group-hover:translate-x-2"
          />
        </Link>
      )}

    </main>
  );
}

function ProjectLoading() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-16">
      <div className="animate-pulse motion-reduce:animate-none">
        <div className="h-4 w-28 rounded bg-surface" />

        <div className="mt-16 h-4 w-48 rounded bg-surface" />

        <div className="mt-5 h-16 w-3/4 rounded-lg bg-surface" />

        <div className="mt-5 h-6 w-1/2 rounded bg-surface" />

        <div className="mt-6 flex flex-wrap gap-2">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-6 w-20 rounded-full bg-surface"
            />
          ))}
        </div>

        <div className="mt-16 aspect-video rounded-2xl bg-surface" />
      </div>
    </main>
  );
}