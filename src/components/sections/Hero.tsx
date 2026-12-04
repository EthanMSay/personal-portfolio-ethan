import {
  ArrowDownRight,
  ArrowUpRight,
  Mail,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import { personal } from "@/data/personal";
import HeroGraphic from "@/components/ui/HeroGraphic";

export default function Hero() {
    const socialLinks = [
    {
        label: "GitHub",
        href: personal.links.github,
        icon: FaGithub,
    },
    {
        label: "LinkedIn",
        href: personal.links.linkedin,
        icon: FaLinkedin,
    },
    {
        label: "Email",
        href: personal.links.email
        ? `mailto:${personal.links.email}`
        : "",
        icon: Mail,
    },
];

  return (
    <section className="mx-auto grid min-h-[75vh] max-w-6xl
                        items-center gap-12 px-6 py-20
                        lg:grid-cols-[1.6fr_1fr]">

      {/* Introduction */}
      <div>

        {personal.availableForWork && (
          <div className="mb-8 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full
                               animate-ping rounded-full
                               bg-green-500 opacity-50
                               motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2
                               rounded-full bg-green-500" />
            </span>

            <span className="font-mono text-xs uppercase
                             tracking-widest text-muted">
              Available for work
            </span>
          </div>
        )}

        <p className="mb-5 font-mono text-sm text-accent">
          Hello, I&apos;m {personal.name}.
        </p>

        <h1 className="text-5xl font-semibold leading-[1.1]
                       tracking-tight sm:text-6xl lg:text-7xl">

          {personal.headline}

          <span className="mt-2 block text-muted">
            {personal.subheadline}
          </span>

        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed
                      text-muted">
          {personal.description}
        </p>

        {/* Action buttons */}
        <div className="mt-10 flex flex-wrap items-center gap-5">

          <a
            href="#projects"
            className="group inline-flex items-center gap-3
                       rounded-lg bg-foreground px-5 py-3
                       text-sm font-medium text-background
                       transition-opacity hover:opacity-80"
          >
            Explore my work

            <ArrowDownRight
              size={17}
              className="transition-transform
                         group-hover:translate-x-0.5
                         group-hover:translate-y-0.5"
            />
          </a>

          <a
            href={personal.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2
                       text-sm font-medium transition-colors
                       hover:text-accent"
          >
            View résumé
            <ArrowUpRight size={16} />
          </a>

        </div>

        {/* Social links */}
        <div className="mt-10 flex items-center gap-5">

          {socialLinks
            .filter((link) => link.href)
            .map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                className="text-muted transition-colors
                           hover:text-foreground"
              >
                <Icon size={21} />
              </a>
            ))}

        </div>
      </div>

      {/* Decorative graphic */}
      <HeroGraphic />

    </section>
  );
}