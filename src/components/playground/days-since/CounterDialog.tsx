
"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { X } from "lucide-react";

import type {
  Counter,
  CounterInput,
} from "@/lib/days-since/types";

import {
  DEFAULT_COUNTER_INPUT,
  toDateTimeLocal,
} from "@/lib/days-since/utils";

interface CounterDialogProps {
  counter?: Counter;
  onClose: () => void;
  onSubmit: (input: CounterInput) => void;
}

const EMOJIS = [
  "📅", "🎉", "💻", "💪",
  "❤️", "✈️", "🎓", "🎂",
  "🎮", "🎵", "⭐", "🌱",
  "💼", "🏠", "📚", "🏆",
];

const COLORS = [
  "#818cf8",
  "#f87171",
  "#fb923c",
  "#facc15",
  "#4ade80",
  "#2dd4bf",
  "#60a5fa",
  "#c084fc",
  "#f472b6",
];

const INPUT_CLASS =
  "w-full rounded-lg border border-border " +
  "bg-background px-3 py-2.5 text-sm " +
  "text-foreground outline-none focus:border-accent";

export default function CounterDialog({
  counter,
  onClose,
  onSubmit,
}: CounterDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [input, setInput] = useState<CounterInput>(
    () =>
      counter
        ? {
            title: counter.title,
            description: counter.description,
            mode: counter.mode,
            targetDate: toDateTimeLocal(
              new Date(counter.targetDate)
            ),
            color: counter.color,
            emoji: counter.emoji,
            display: counter.display,
          }
        : {
            ...DEFAULT_COUNTER_INPUT,
            targetDate: toDateTimeLocal(),
            color: COLORS[0],
          }
  );

  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  function updateField<K extends keyof CounterInput>(
    field: K,
    value: CounterInput[K]
  ) {
    setInput((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!input.title.trim()) {
      setError("Please enter a title.");
      return;
    }

    const target = new Date(input.targetDate).getTime();
    const now = Date.now();

    if (!Number.isFinite(target)) {
      setError("Please enter a valid date and time.");
      return;
    }

    if (input.mode === "since" && target > now) {
      setError(
        "A Days Since counter must use a past or current date."
      );
      return;
    }

    if (input.mode === "until" && target <= now) {
      setError(
        "A Days Until counter must use a future date."
      );
      return;
    }

    onSubmit({
      ...input,
      title: input.title.trim(),
      description: input.description.trim(),
      targetDate: new Date(target).toISOString(),
    });
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="counter-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[90dvh]
            w-[calc(100%-2rem)] max-w-4xl
            overflow-hidden rounded-2xl
            border border-border bg-surface
            p-0 text-foreground shadow-xl
            backdrop:bg-black/60
            [&:not([open])]:hidden"
    >
      <form
        onSubmit={handleSubmit}
        className="flex max-h-[90dvh] flex-col"
      >
        {/* Header */}
        <div
          className="flex shrink-0 items-start
                    justify-between gap-4
                    border-b border-border px-6 py-5"
        >
          <div>
            <h2
              id="counter-dialog-title"
              className="text-xl font-semibold"
            >
              {counter ? "Edit counter" : "New counter"}
            </h2>

            <p className="mt-1 text-sm text-muted">
              {counter
                ? "Update your counter's details."
                : "Keep track of a moment that matters."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-muted
                       hover:bg-background
                       hover:text-foreground"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="grid gap-8 p-6 md:grid-cols-[1.2fr_1fr]">

            {/* Counter settings */}
            <div className="min-w-0 space-y-5">

              {/* Counter mode */}
              <fieldset>
                <legend className="mb-2 text-sm font-medium">
                  Counter type
                </legend>

                <div className="grid grid-cols-2 gap-2">
                  {(["since", "until"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      aria-pressed={input.mode === mode}
                      onClick={() => updateField("mode", mode)}
                      className={`rounded-lg border px-3 py-2.5
                        text-sm transition-colors ${
                          input.mode === mode
                            ? "border-accent bg-accent/10 text-accent"
                            : "border-border text-muted hover:bg-background"
                        }`}
                    >
                      Days {mode}
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Title */}
              <label className="block">
                <span className="mb-2 block text-sm font-medium">
                  Title
                </span>

                <input
                  type="text"
                  value={input.title}
                  onChange={(event) =>
                    updateField("title", event.target.value)
                  }
                  placeholder="e.g. Started a new job"
                  maxLength={80}
                  required
                  autoFocus
                  className={INPUT_CLASS}
                />
              </label>

              {/* Description */}
              <label className="block">
                <span className="mb-2 block text-sm font-medium">
                  Description{" "}
                  <span className="font-normal text-muted">
                    (optional)
                  </span>
                </span>

                <textarea
                  value={input.description}
                  onChange={(event) =>
                    updateField("description", event.target.value)
                  }
                  placeholder="Add a little context..."
                  maxLength={300}
                  rows={2}
                  className={`${INPUT_CLASS} resize-y`}
                />
              </label>

              {/* Date and time */}
              <label className="block">
                <span className="mb-2 block text-sm font-medium">
                  {input.mode === "since"
                    ? "Start date and time"
                    : "Target date and time"}
                </span>

                <input
                  type="datetime-local"
                  value={input.targetDate}
                  onChange={(event) =>
                    updateField("targetDate", event.target.value)
                  }
                  required
                  className={`${INPUT_CLASS} dark:[color-scheme:dark]`}
                />
              </label>

              {/* Emoji */}
              <fieldset>
                <legend className="mb-2 text-sm font-medium">
                  Icon
                </legend>

                <div className="flex flex-wrap gap-2">
                  {EMOJIS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      aria-label={`Select ${emoji} icon`}
                      aria-pressed={input.emoji === emoji}
                      onClick={() => updateField("emoji", emoji)}
                      className={`flex size-10 items-center
                        justify-center rounded-lg border text-xl
                        transition-colors ${
                          input.emoji === emoji
                            ? "border-accent bg-accent/10"
                            : "border-border hover:bg-background"
                        }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Color */}
              <fieldset>
                <legend className="mb-2 text-sm font-medium">
                  Counter color
                </legend>

                <div className="flex flex-wrap items-center gap-3">
                  {COLORS.map((color) => (
                    <button
                      key={color}
                      type="button"
                      aria-label={`Select color ${color}`}
                      aria-pressed={input.color === color}
                      onClick={() => updateField("color", color)}
                      style={{ backgroundColor: color }}
                      className={`size-7 rounded-full
                        transition-transform hover:scale-110 ${
                          input.color === color
                            ? "ring-2 ring-accent ring-offset-2 ring-offset-surface"
                            : ""
                        }`}
                    />
                  ))}

                  <input
                    type="color"
                    aria-label="Custom counter color"
                    value={input.color}
                    onChange={(event) =>
                      updateField("color", event.target.value)
                    }
                    className="size-8 cursor-pointer rounded-md
                              border border-border bg-background"
                  />
                </div>
              </fieldset>

              {/* Display format */}
              <fieldset>
                <legend className="mb-2 text-sm font-medium">
                  Display format
                </legend>

                <div className="space-y-3">
                  <label className="flex cursor-pointer items-center gap-3 text-sm">
                    <input
                      type="radio"
                      name="display"
                      checked={input.display === "days"}
                      onChange={() =>
                        updateField("display", "days")
                      }
                      className="accent-accent"
                    />
                    Days only
                  </label>

                  <label className="flex cursor-pointer items-center gap-3 text-sm">
                    <input
                      type="radio"
                      name="display"
                      checked={input.display === "detailed"}
                      onChange={() =>
                        updateField("display", "detailed")
                      }
                      className="accent-accent"
                    />
                    Days, hours, minutes and seconds
                  </label>
                </div>
              </fieldset>

              {/* Validation error */}
              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-500/10
                            px-3 py-2 text-sm text-red-500"
                >
                  {error}
                </p>
              )}
            </div>

            {/* Preview column */}
            <aside className="min-w-0">
              <div className="space-y-3 md:sticky md:top-0">
                <p
                  className="font-mono text-xs uppercase
                            tracking-widest text-muted"
                >
                  Live preview
                </p>

                <div
                  className="flex min-h-64 items-center
                            justify-center rounded-xl
                            border border-dashed border-border
                            bg-background p-6 text-center"
                >
                  <p className="text-sm text-muted">
                    Your counter preview will appear here.
                  </p>
                </div>

                <p className="text-xs leading-relaxed text-muted">
                  Customize your counter to see how it will
                  appear on your dashboard.
                </p>
              </div>
            </aside>

          </div>
        </div>
        {/* Actions */}
        <div
          className="flex shrink-0 items-center
                    justify-end gap-3 border-t
                    border-border bg-surface px-6 py-4"
        >
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-border
                       px-4 py-2.5 text-sm text-muted
                       hover:bg-background"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-lg bg-accent px-4 py-2.5
                       text-sm font-medium text-background
                       hover:opacity-80"
          >
            {counter ? "Save changes" : "Create counter"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
