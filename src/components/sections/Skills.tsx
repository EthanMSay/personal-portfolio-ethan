import SectionHeading from "@/components/ui/SectionHeading";
import SkillIcon from "@/components/ui/SkillIcon";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-24"
    >
      <div className="border-t border-border pt-10">

        <SectionHeading
          number="04"
          title="My toolkit."
        />

        <p className="mt-4 max-w-xl text-muted">
          Languages, frameworks, and tools I&apos;ve worked
          with throughout my projects and experience.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">

          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-border
                         bg-surface p-6 transition-colors
                         hover:border-accent/40"
            >
              <h3 className="font-mono text-sm text-accent">
                {group.category}
              </h3>

              <div className="mt-5 flex flex-wrap gap-2">

                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-2
                               rounded-md border border-border
                               bg-background px-3 py-2
                               text-sm text-foreground
                               transition-all duration-200
                               hover:-translate-y-0.5
                               hover:border-accent/50
                               motion-reduce:transform-none"
                  >
                    <SkillIcon skill={skill} />
                    {skill}
                  </span>
                ))}

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}