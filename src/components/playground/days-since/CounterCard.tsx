
"use client";

import {
  CalendarDays,
  Pencil,
  RotateCcw,
  Trash2,
} from "lucide-react";

import type { Counter } from "@/lib/days-since/types";

import {
  getTimeDifference,
  formatDate,
} from "@/lib/days-since/utils";

interface CounterCardProps {
  counter: Counter;
  now: number;
  onEdit: (counter: Counter) => void;
  onReset: (id: string) => void;
  onDelete: (id: string) => void;
}

const ACTION_CLASS =
  "rounded-lg p-2 text-muted transition-colors " +
  "hover:bg-background hover:text-accent";

export default function CounterCard({
  counter,
  now,
  onEdit,
  onReset,
  onDelete,
}: CounterCardProps) {
  const time = getTimeDifference(
    counter.targetDate,
    counter.mode,
    now
  );

  function pad(value: number) {
    return String(value).padStart(2, "0");
  }

  return (
    <article
      className="group relative flex h-full flex-col
                 overflow-hidden rounded-xl border
                 border-border bg-surface
                 transition-colors hover:border-accent/40"
    >
      {/* Colored accent */}
      <div
        className="h-1 w-full"
        style={{ backgroundColor: counter.color }}
      />

      <div className="flex flex-1 flex-col p-5">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div
            className="flex size-11 items-center
                       justify-center rounded-xl text-2xl"
            style={{
              backgroundColor: `${counter.color}20`,
            }}
          >
            {counter.emoji}
          </div>

          <span
            className="rounded-full border border-border
                       px-2.5 py-1 text-xs text-muted"
          >
            Days {counter.mode}
          </span>
        </div>

        {/* Time display */}
        <div
          className="flex min-h-36 flex-col items-center
                     justify-center py-6 text-center"
        >
          <p
            style={{ color: counter.color }}
            className="text-5xl font-bold tracking-tight
                       tabular-nums sm:text-6xl"
          >
            {time.days.toLocaleString()}
          </p>

          <p className="mt-2 text-sm text-muted">
            {time.isComplete
              ? "Countdown complete!"
              : `${time.days === 1 ? "day" : "days"} ${counter.mode}`}
          </p>

          {counter.display === "detailed" && (
            <p
              className="mt-3 font-mono text-xs
                         tabular-nums text-muted"
            >
              {pad(time.hours)}h{" "}
              {pad(time.minutes)}m{" "}
              {pad(time.seconds)}s
            </p>
          )}
        </div>

        {/* Event information */}
        <div className="flex-1">
          <h3 className="break-words text-base font-semibold">
            {counter.title}
          </h3>

          {counter.description && (
            <p
              className="mt-1.5 break-words text-sm
                         leading-relaxed text-muted"
            >
              {counter.description}
            </p>
          )}

          <div
            className="mt-3 flex items-center
                       gap-2 text-xs text-muted"
          >
            <CalendarDays size={14} />
            {formatDate(counter.targetDate)}
          </div>
        </div>

        {/* Actions */}
        <div
          className="mt-5 flex items-center
                     justify-between border-t
                     border-border pt-3"
        >
          <div>
            {counter.mode === "since" && (
              <button
                type="button"
                onClick={() => onReset(counter.id)}
                title="Reset counter"
                aria-label="Reset counter"
                className={ACTION_CLASS}
              >
                <RotateCcw size={16} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onEdit(counter)}
              title="Edit counter"
              aria-label="Edit counter"
              className={ACTION_CLASS}
            >
              <Pencil size={16} />
            </button>

            <button
              type="button"
              onClick={() => onDelete(counter.id)}
              title="Delete counter"
              aria-label="Delete counter"
              className="rounded-lg p-2 text-muted
                         transition-colors
                         hover:bg-red-500/10
                         hover:text-red-500"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
