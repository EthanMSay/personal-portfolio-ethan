"use client";

import Link from "next/link";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { personal } from "@/data/personal";
import { ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Playground", href: "/playground" },
];

export default function Header() {
  const pathname = usePathname();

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

          {navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  isActive
                    ? pathname === item.href ? "page" : "location"
                    : undefined
                }
                className={`relative py-2 text-sm
                            transition-colors duration-200 ${
                  isActive
                    ? "font-medium text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}

                {/* Active page indicator */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0
                              h-[2px] rounded-full bg-accent
                              transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}

          {/* Resume */}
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