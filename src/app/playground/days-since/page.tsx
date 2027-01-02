
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import DaysSince from "@/components/playground/DaysSince";

export const metadata: Metadata = {
  title: "Days Since",
  description: "Keep track of the moments that matter.",
};

export default function DaysSincePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-6 sm:py-8">
      <Link
        href="/playground"
        className="inline-flex items-center gap-2 text-sm
                   text-muted transition-colors
                   hover:text-foreground"
      >
        <ArrowLeft size={16} />
        Back to Playground
      </Link>

      <div className="mt-5">
        <span className="font-mono text-xs uppercase
                         tracking-[0.3em] text-accent">
          Experiment 002
        </span>

        <h1 className="mt-2 text-3xl font-bold
                       tracking-tight sm:text-4xl">
          Days Since.
        </h1>

        <p className="mt-2 text-sm text-muted">
          Keep track of the moments that matter.
        </p>
      </div>

      <div className="mt-6">
        <DaysSince />
      </div>
    </main>
  );
}
