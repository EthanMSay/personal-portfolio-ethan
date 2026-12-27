"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

type WheelConfirmDialogProps = {
  title: string;
  description: string;
  confirmLabel: string;
  destructive?: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export default function WheelConfirmDialog({
  title,
  description,
  confirmLabel,
  destructive = false,
  onClose,
  onConfirm,
}: WheelConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="wheel-confirm-title"
      aria-describedby="wheel-confirm-description"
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
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <h2
            id="wheel-confirm-title"
            className="text-xl font-semibold"
          >
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-md p-1 text-muted
                       hover:text-foreground"
          >
            <X size={18} />
          </button>
        </div>

        <p
          id="wheel-confirm-description"
          className="mt-3 text-sm leading-relaxed text-muted"
        >
          {description}
        </p>

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            autoFocus
            onClick={onClose}
            className="rounded-lg border border-border
                       px-4 py-2 text-sm text-muted
                       hover:text-foreground"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className={`rounded-lg px-4 py-2
                        text-sm font-medium text-white
                        transition-opacity hover:opacity-90 ${
              destructive
                ? "bg-red-600"
                : "bg-accent"
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}