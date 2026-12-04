import { personal } from "@/data/personal";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border">

      <div className="mx-auto flex max-w-6xl flex-col
                      gap-5 px-6 py-8 sm:flex-row
                      sm:items-center sm:justify-between">

        <div>
          <p className="text-sm text-muted">
            Designed & developed by {personal.name}.
          </p>

          <p className="mt-1 font-mono text-xs text-muted">
            Built with Next.js & TypeScript.
          </p>
        </div>

        <div className="flex items-center gap-5">

          {personal.links.github && (
            <a
              href={personal.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm
                         text-muted hover:text-foreground"
            >
              GitHub
              <ArrowUpRight size={13} />
            </a>
          )}

          {personal.links.linkedin && (
            <a
              href={personal.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm
                         text-muted hover:text-foreground"
            >
              LinkedIn
              <ArrowUpRight size={13} />
            </a>
          )}

        </div>
      </div>
    </footer>
  );
}