import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import DecisionWheel from "@/components/playground/DecisionWheel";

export const metadata: Metadata = {
  title: "Decision Wheel",
  description: "A customizable random decision wheel.",
};

export default function DecisionWheelPage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-16">
      <Link
        href="/playground"
        className="inline-flex items-center gap-2 text-sm
                   text-muted transition-colors
                   hover:text-foreground"
      >
        <ArrowLeft size={16} />
        Back to Playground
      </Link>

      <div className="mt-10">
        <span className="font-mono text-xs uppercase
                         tracking-[0.3em] text-accent">
          Experiment 001
        </span>

        <h1 className="mt-4 text-4xl font-bold
                       tracking-tight sm:text-5xl">
          Decision Wheel.
        </h1>

        <p className="mt-4 text-muted">
          For when making a decision is too much work. (The choices are from an unemployed guy, feel free to change the choices)
        </p>
      </div>

      <div className="mt-12">
        <DecisionWheel />
      </div>
    </main>
  );
}