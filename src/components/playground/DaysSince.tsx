
"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";

import type {
  Counter,
  CounterFilter,
  CounterInput,
  CounterSort,
} from "@/lib/days-since/types";

import {
  createCounter,
  updateCounter,
  resetCounter,
  sortCounters,
} from "@/lib/days-since/utils";

import {
  loadCounters,
  saveCounters,
} from "@/lib/days-since/storage";

import CounterDialog from "./days-since/CounterDialog";
import CounterGrid from "./days-since/CounterGrid";
import CounterConfirmDialog from "./days-since/CounterConfirmDialog";

const FILTERS: {
  label: string;
  value: CounterFilter;
}[] = [
  { label: "All counters", value: "all" },
  { label: "Days since", value: "since" },
  { label: "Days until", value: "until" },
];

interface PendingAction {
  type: "reset" | "delete";
  counterId: string;
}

export default function DaysSince() {
  const [counters, setCounters] = useState<Counter[]>([]);
  const [filter, setFilter] = useState<CounterFilter>("all");
  const [sort, setSort] = useState<CounterSort>("newest");

  const [now, setNow] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [editingCounter, setEditingCounter] =
    useState<Counter | undefined>(undefined);

  const [pendingAction, setPendingAction] =
    useState<PendingAction | null>(null);

  // Load saved counters.
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setCounters(loadCounters());
      setNow(Date.now());
      setIsLoaded(true);
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  // Persist counter changes.
  useEffect(() => {
    if (!isLoaded) return;

    const success = saveCounters(counters);

    if (!success) {
      console.error("Unable to save counters.");
    }
  }, [counters, isLoaded]);

  // Shared timer.
  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  // Filter and sort counters.
  const visibleCounters = useMemo(() => {
    const filtered =
      filter === "all"
        ? counters
        : counters.filter(
            (counter) => counter.mode === filter
          );

    return sortCounters(filtered, sort);
  }, [counters, filter, sort]);

  const pendingCounter = pendingAction
    ? counters.find(
        (counter) =>
          counter.id === pendingAction.counterId
      )
    : undefined;

  // Create and edit dialog.
  function handleOpenCreate() {
    setEditingCounter(undefined);
    setIsDialogOpen(true);
  }

  function handleOpenEdit(counter: Counter) {
    setEditingCounter(counter);
    setIsDialogOpen(true);
  }

  function handleCloseDialog() {
    setIsDialogOpen(false);
    setEditingCounter(undefined);
  }

  function handleDialogSubmit(input: CounterInput) {
    if (editingCounter) {
      setCounters((previous) =>
        previous.map((counter) =>
          counter.id === editingCounter.id
            ? updateCounter(counter, input)
            : counter
        )
      );
    } else {
      const counter = createCounter(input);

      setCounters((previous) => [
        ...previous,
        counter,
      ]);
    }

    setNow(Date.now());
    handleCloseDialog();
  }

  // Confirmation dialog.
  function handleRequestReset(id: string) {
    setPendingAction({
      type: "reset",
      counterId: id,
    });
  }

  function handleRequestDelete(id: string) {
    setPendingAction({
      type: "delete",
      counterId: id,
    });
  }

  function handleCancelAction() {
    setPendingAction(null);
  }

  function handleConfirmAction() {
    if (!pendingAction) return;

    const { type, counterId } = pendingAction;

    if (type === "delete") {
      setCounters((previous) =>
        previous.filter(
          (counter) => counter.id !== counterId
        )
      );
    } else {
      setCounters((previous) =>
        previous.map((counter) =>
          counter.id === counterId
            ? resetCounter(counter)
            : counter
        )
      );

      setNow(Date.now());
    }

    setPendingAction(null);
  }

  if (!isLoaded) {
    return (
      <div className="py-12 text-center text-sm text-muted">
        Loading counters...
      </div>
    );
  }

  return (
    <section className="space-y-6">
      {/* Toolbar */}
      <div
        className="flex flex-wrap items-center
                   justify-between gap-4"
      >
        <div>
          <h2 className="text-lg font-semibold">
            Your counters
          </h2>

          <p className="mt-1 text-sm text-muted">
            {counters.length}{" "}
            {counters.length === 1
              ? "counter"
              : "counters"}
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2
                     rounded-lg bg-accent px-4 py-2.5
                     text-sm font-medium text-background
                     transition-opacity hover:opacity-80"
        >
          <Plus size={16} />
          New counter
        </button>
      </div>

      {/* Filters and sorting */}
      <div
        className="flex flex-wrap items-center
                   justify-between gap-3
                   border-b border-border pb-4"
      >
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setFilter(item.value)}
              aria-pressed={filter === item.value}
              className={`rounded-lg px-3 py-2 text-sm
                transition-colors ${
                  filter === item.value
                    ? "bg-accent/10 text-accent"
                    : "text-muted hover:bg-surface"
                }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <select
          aria-label="Sort counters"
          value={sort}
          onChange={(event) =>
            setSort(event.target.value as CounterSort)
          }
          className="rounded-lg border border-border
                     bg-background px-3 py-2 text-sm
                     text-foreground outline-none
                     focus:border-accent"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="title">Name (A–Z)</option>
        </select>
      </div>

      {/* Counter grid */}
      <CounterGrid
        counters={visibleCounters}
        totalCount={counters.length}
        now={now}
        onCreate={handleOpenCreate}
        onEdit={handleOpenEdit}
        onReset={handleRequestReset}
        onDelete={handleRequestDelete}
      />

      {/* Create and edit dialog */}
      {isDialogOpen && (
        <CounterDialog
          counter={editingCounter}
          onClose={handleCloseDialog}
          onSubmit={handleDialogSubmit}
        />
      )}

      {/* Confirmation dialog */}
      {pendingAction && pendingCounter && (
        <CounterConfirmDialog
          action={pendingAction.type}
          counterTitle={pendingCounter.title}
          onClose={handleCancelAction}
          onConfirm={handleConfirmAction}
        />
      )}
    </section>
  );
}
