import { ArrowUpRight, Mail } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { personal } from "@/data/personal";

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-24"
    >
      <div className="border-t border-border pt-10">

        <SectionHeading
          number="05"
          title="Get in touch."
        />

        <div className="py-12 sm:py-16">

          {personal.availableForWork && (
            <div className="mb-6 flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full
                                 w-full animate-ping rounded-full
                                 bg-green-500 opacity-50
                                 motion-reduce:animate-none" />

                <span className="relative inline-flex h-2
                                 w-2 rounded-full bg-green-500" />
              </span>

              <span className="font-mono text-xs uppercase
                               tracking-widest text-muted">
                Available for work
              </span>
            </div>
          )}

          <h3 className="text-4xl font-semibold tracking-tight
                         sm:text-5xl lg:text-6xl">
            Let&apos;s build something.
            <span className="mt-2 block text-muted">
              Together.
            </span>
          </h3>

          <p className="mt-6 max-w-lg leading-relaxed text-muted">
            I&apos;m currently open to software engineering
            opportunities, interesting projects, and new
            connections. Feel free to reach out.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">

            <a
              href={`mailto:${personal.links.email}`}
              className="inline-flex items-center gap-3
                         rounded-lg bg-foreground px-5 py-3
                         text-sm font-medium text-background
                         transition-opacity hover:opacity-80"
            >
              <Mail size={16} />
              Send me an email
              <ArrowUpRight size={15} />
            </a>

            <a
              href={personal.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2
                         text-sm font-medium transition-colors
                         hover:text-accent"
            >
              Connect on LinkedIn
              <ArrowUpRight size={15} />
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}