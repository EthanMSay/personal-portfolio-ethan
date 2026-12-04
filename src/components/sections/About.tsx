import { MapPin, GraduationCap } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { about } from "@/data/about";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-24"
    >
      <div className="border-t border-border pt-10">

        <SectionHeading
          number="02"
          title="A little about me."
        />

        <div className="mt-10 grid gap-12
                        md:grid-cols-[3fr_2fr]">

          {/* Biography */}
          <div>
            <h3 className="text-3xl font-semibold
                           tracking-tight sm:text-4xl">
              {about.headline}
            </h3>

            <div className="mt-6 space-y-5">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Personal information */}
          <div className="space-y-8 rounded-xl
                          border border-border
                          bg-surface p-6 sm:p-8">

            <div>
              <div className="mb-3 flex items-center
                              gap-2 text-accent">
                <MapPin size={18} />
                <span className="font-mono text-xs uppercase">
                  Based in
                </span>
              </div>

              <p className="font-medium">
                {about.location}
              </p>
            </div>

            <div className="border-t border-border pt-6">
              <div className="mb-3 flex items-center
                              gap-2 text-accent">
                <GraduationCap size={18} />
                <span className="font-mono text-xs uppercase">
                  Education
                </span>
              </div>

              <p className="font-medium">
                {about.education.university}
              </p>

              <p className="mt-2 text-sm text-muted">
                {about.education.degree}
              </p>

              <p className="mt-1 text-sm text-muted">
                Specialization in{" "}
                {about.education.specialization}
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}