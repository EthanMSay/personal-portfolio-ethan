"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

export type WheelDialogMode =
  | "save"
  | "rename"
  | "delete";

type WheelDialogProps = {
  mode: WheelDialogMode;
  initialName: string;
  onClose: () => void;
  onConfirm: (name: string) => void;
};

export default function WheelDialog({
  mode,
  initialName,
  onClose,
  onConfirm,
}: WheelDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState(initialName);

  const isDelete = mode === "delete";

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const title =
    mode === "save"
      ? "Save wheel"
      : mode === "rename"
        ? "Rename wheel"
        : "Delete wheel?";

  const description =
    mode === "save"
      ? "Give your wheel a name so you can use it again later."
      : mode === "rename"
        ? "Choose a new name for your saved wheel."
        : `Are you sure you want to delete "${initialName}"? This cannot be undone.`;

  const confirmLabel =
    mode === "save"
      ? "Save wheel"
      : mode === "rename"
        ? "Rename"
        : "Delete wheel";

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!isDelete && !name.trim()) return;

    onConfirm(name.trim());
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="wheel-dialog-title"
      aria-describedby="wheel-dialog-description"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto
                 w-[calc(100%-2rem)] max-w-md
                 rounded-xl border border-border
                 bg-surface p-0 text-foreground
                 shadow-2xl backdrop:bg-black/50
                 backdrop:backdrop-blur-sm"
    >
      <form
        onSubmit={handleSubmit}
        className="p-5 sm:p-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2
            id="wheel-dialog-title"
            className="text-xl font-semibold"
          >
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-md p-1 text-muted
                       transition-colors
                       hover:text-foreground"
          >
            <X size={18} />
          </button>
        </div>

        <p
          id="wheel-dialog-description"
          className="mt-2 text-sm leading-relaxed text-muted"
        >
          {description}
        </p>

        {/* Name input */}
        {!isDelete && (
          <div className="mt-5">
            <label
              htmlFor="wheel-name"
              className="text-sm font-medium"
            >
              Wheel name
            </label>

            <input
              id="wheel-name"
              type="text"
              autoFocus
              maxLength={60}
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              onFocus={(event) =>
                event.target.select()
              }
              placeholder="My Wheel"
              className="mt-2 w-full rounded-lg
                         border border-border
                         bg-background px-3 py-2.5
                         text-sm outline-none
                         transition-colors
                         focus:border-accent"
            />

            <p className="mt-1 text-right text-xs text-muted">
              {name.length}/60
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            autoFocus={isDelete}
            className="rounded-lg border border-border
                       px-4 py-2 text-sm text-muted
                       transition-colors
                       hover:text-foreground"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={!isDelete && !name.trim()}
            className={`rounded-lg px-4 py-2
                        text-sm font-medium text-white
                        transition-opacity
                        hover:opacity-90
                        disabled:cursor-not-allowed
                        disabled:opacity-40 ${
              isDelete
                ? "bg-red-600"
                : "bg-accent"
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </form>
    </dialog>
  );
}