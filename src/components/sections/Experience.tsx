import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-24"
    >
      <div className="border-t border-border pt-10">

        <SectionHeading
          number="03"
          title="Experience."
        />

        <div className="mt-10">
          {experiences.map((experience) => (
            <article
              key={experience.id}
              className="grid gap-6 border-b border-border
                         py-8 first:pt-0 last:border-b-0
                         md:grid-cols-[1fr_2fr]"
            >

              {/* Company information */}
              <div>
                <div className="mb-4 flex h-12 w-12
                                items-center justify-center
                                rounded-lg border border-border
                                bg-surface text-accent">
                  <BriefcaseBusiness size={22} />
                </div>

                <h3 className="text-xl font-semibold">
                  {experience.company}
                </h3>

                <p className="mt-1 text-sm text-muted">
                  {experience.role}
                </p>

                {experience.period && (
                  <p className="mt-3 font-mono
                                text-xs text-muted">
                    {experience.period}
                  </p>
                )}

                {experience.website && (
                  <a
                    href={experience.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center
                               gap-1 text-sm text-accent"
                  >
                    Company website
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>

              {/* Experience details */}
              <div>
                <p className="leading-relaxed text-muted">
                  {experience.description}
                </p>

                <ul className="mt-5 space-y-3">
                  {experience.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3
                                 text-sm leading-relaxed
                                 text-muted"
                    >
                      <span className="mt-2 h-1.5 w-1.5
                                       shrink-0 rounded-full
                                       bg-accent" />

                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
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

            </article>
          ))}
        </div>
      </div>
    </section>
  );
}