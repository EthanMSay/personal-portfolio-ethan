import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experiments } from "@/data/experiments";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "A collection of experiments, creative projects, and things I build for fun.",
};

export default function PlaygroundPage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <span className="font-mono text-xs uppercase
                         tracking-[0.3em] text-accent">
          Just for fun
        </span>

        <h1 className="mt-4 text-5xl font-bold
                       tracking-tight sm:text-6xl">
          Playground.
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-muted">
          A collection of experiments, little ideas, and
          things I build just because I&apos;m curious.
        </p>
      </div>

      <section className="mt-16 border-t border-border pt-10">
        <div className="grid gap-6 sm:grid-cols-2">
          {experiments.map((experiment) => (
            <Link
              key={experiment.slug}
              href={`/playground/${experiment.slug}`}
              className="group overflow-hidden rounded-xl
                         border border-border bg-surface
                         transition-colors hover:border-accent"
            >
              <div className="flex aspect-[16/9] items-center
                              justify-center bg-accent/5">
                <experiment.icon
                  size={64}
                  strokeWidth={1}
                  className="text-accent transition-transform
                            duration-300 group-hover:rotate-12"
                />
              </div>

              <div className="p-6">
                <span className="font-mono text-[10px]
                                 uppercase tracking-widest
                                 text-accent">
                  {experiment.category}
                </span>

                <div className="mt-2 flex items-center
                                justify-between">
                  <h2 className="text-xl font-semibold">
                    {experiment.title}
                  </h2>

                  <ArrowUpRight
                    size={18}
                    className="text-muted group-hover:text-accent"
                  />
                </div>

                <p className="mt-3 text-sm leading-relaxed
                              text-muted">
                  {experiment.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {experiment.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border
                                 px-2 py-1 text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <p className="mt-12 text-sm text-muted">
        More experiments coming whenever inspiration strikes.
      </p>
    </main>
  );
}