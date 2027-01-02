
"use client";

import { useEffect, useRef } from "react";
import { RotateCcw, Trash2 } from "lucide-react";

interface CounterConfirmDialogProps {
  action: "reset" | "delete";
  counterTitle: string;
  onClose: () => void;
  onConfirm: () => void;
}

export default function CounterConfirmDialog({
  action,
  counterTitle,
  onClose,
  onConfirm,
}: CounterConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isDelete = action === "delete";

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

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-description"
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
                 w-[calc(100%-2rem)] max-w-sm
                 rounded-2xl border border-border
                 bg-surface p-0 text-foreground
                 shadow-xl backdrop:bg-black/60"
    >
      <div className="p-6">
        <div
          className={`flex size-12 items-center
            justify-center rounded-xl ${
              isDelete
                ? "bg-red-500/10 text-red-500"
                : "bg-accent/10 text-accent"
            }`}
        >
          {isDelete ? (
            <Trash2 size={22} />
          ) : (
            <RotateCcw size={22} />
          )}
        </div>

        <h2
          id="confirm-dialog-title"
          className="mt-4 text-xl font-semibold"
        >
          {isDelete ? "Delete counter?" : "Reset counter?"}
        </h2>

        <p
          id="confirm-dialog-description"
          className="mt-2 text-sm leading-relaxed text-muted"
        >
          {isDelete ? (
            <>
              <strong className="break-words text-foreground">
                {counterTitle}
              </strong>{" "}
              will be permanently deleted. This action
              cannot be undone.
            </>
          ) : (
            <>
              The start date for{" "}
              <strong className="break-words text-foreground">
                {counterTitle}
              </strong>{" "}
              will be set to the current time. Your
              previous elapsed time will be lost.
            </>
          )}
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            autoFocus
            onClick={onClose}
            className="rounded-lg border border-border
                       px-4 py-2.5 text-sm text-muted
                       hover:bg-background"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className={`rounded-lg px-4 py-2.5
              text-sm font-medium transition-opacity
              hover:opacity-80 ${
                isDelete
                  ? "bg-red-600 text-white"
                  : "bg-accent text-background"
              }`}
          >
            {isDelete ? "Delete" : "Reset"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
