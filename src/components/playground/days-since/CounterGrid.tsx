
"use client";

import { CalendarDays, Plus } from "lucide-react";
import type { Counter } from "@/lib/days-since/types";
import CounterCard from "./CounterCard";

interface CounterGridProps {
  counters: Counter[];
  totalCount: number;
  now: number;
  onCreate: () => void;
  onEdit: (counter: Counter) => void;
  onReset: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function CounterGrid({
  counters,
  totalCount,
  now,
  onCreate,
  onEdit,
  onReset,
  onDelete,
}: CounterGridProps) {
  if (counters.length === 0) {
    return (
      <div
        className="flex flex-col items-center
                   rounded-xl border border-dashed
                   border-border px-6 py-16 text-center"
      >
        <div
          className="flex size-14 items-center
                     justify-center rounded-xl
                     bg-accent/10 text-accent"
        >
          <CalendarDays size={28} strokeWidth={1.5} />
        </div>

        <h3 className="mt-5 font-semibold">
          {totalCount === 0
            ? "No counters yet"
            : "No matching counters"}
        </h3>

        <p className="mt-2 max-w-xs text-sm text-muted">
          {totalCount === 0
            ? "Create your first counter and start tracking the moments that matter."
            : "Try selecting a different filter."}
        </p>

        {totalCount === 0 && (
          <button
            type="button"
            onClick={onCreate}
            className="mt-6 inline-flex items-center
                       gap-2 rounded-lg border
                       border-border px-4 py-2
                       text-sm transition-colors
                       hover:border-accent
                       hover:text-accent"
          >
            <Plus size={16} />
            Create a counter
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      className="grid auto-rows-fr gap-4
                 sm:grid-cols-2 lg:grid-cols-3"
    >
      {counters.map((counter) => (
        <CounterCard
          key={counter.id}
          counter={counter}
          now={now}
          onEdit={onEdit}
          onReset={onReset}
          onDelete={onDelete}
        />
      ))}

      {/* Add counter card */}
      <button
        type="button"
        onClick={onCreate}
        className="group flex min-h-64 flex-col
                   items-center justify-center gap-3
                   rounded-xl border border-dashed
                   border-border text-muted
                   transition-colors
                   hover:border-accent
                   hover:bg-accent/5
                   hover:text-accent"
      >
        <div
          className="flex size-12 items-center
                     justify-center rounded-full
                     bg-surface transition-colors
                     group-hover:bg-accent/10"
        >
          <Plus size={24} strokeWidth={1.5} />
        </div>

        <span className="text-sm font-medium">
          Add a counter
        </span>
      </button>
    </div>
  );
}
