import Link from "next/link";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { personal } from "@/data/personal";
import { ArrowUpRight } from "lucide-react";

const navigation = [
  { label: "Work", href: "/projects" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border
                       bg-background/90 backdrop-blur-md">

      <nav className="mx-auto flex h-20 max-w-6xl
                      items-center justify-between px-6">

        {/* Logo */}
        <Link
          href="/"
          className="text-3xl font-bold tracking-tighter"
          aria-label="Home"
        >
          {personal.initials}
          <span className="text-accent">.</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-4 sm:gap-8">

          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors
                         hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}

          <a
            href={personal.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 text-sm
                       text-muted transition-colors
                       hover:text-foreground sm:flex"
          >
            Resume
            <ArrowUpRight size={14} />
          </a>

          <ThemeToggle />

        </div>
      </nav>
    </header>
  );
}