"use client";

import { useEffect, useRef, useState } from "react";

import {
  Ellipsis,
  Pencil,
  Copy,
  Trash2,
} from "lucide-react";

type WheelActionsProps = {
  disabled: boolean;
  onRename: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
};

export default function WheelActions({
  disabled,
  onRename,
  onDuplicate,
  onDelete,
}: WheelActionsProps) {
  const [open, setOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(event: PointerEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [open]);

  function handleAction(action: () => void) {
    setOpen(false);
    triggerRef.current?.focus();
    action();
  }

  return (
    <div ref={menuRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-label="Wheel actions"
        aria-expanded={open && !disabled}
        onClick={() => setOpen(!open)}
        className="flex items-center justify-center
                   rounded-lg border border-border
                   px-3 py-2.5 text-muted
                   transition-colors
                   hover:text-foreground
                   disabled:cursor-not-allowed
                   disabled:opacity-40"
      >
        <Ellipsis size={20} />
      </button>

      {open && !disabled && (
        <div
          className="absolute right-0 top-full z-30
                     mt-2 w-44 rounded-lg
                     border border-border
                     bg-surface p-1 shadow-lg"
        >
          <button
            type="button"
            onClick={() => handleAction(onRename)}
            className="flex w-full items-center gap-3
                       rounded-md px-3 py-2 text-left
                       text-sm text-muted
                       transition-colors
                       hover:bg-accent/10
                       hover:text-foreground"
          >
            <Pencil size={15} />
            Rename
          </button>

          <button
            type="button"
            onClick={() => handleAction(onDuplicate)}
            className="flex w-full items-center gap-3
                       rounded-md px-3 py-2 text-left
                       text-sm text-muted
                       transition-colors
                       hover:bg-accent/10
                       hover:text-foreground"
          >
            <Copy size={15} />
            Duplicate
          </button>

          <div className="my-1 border-t border-border" />

          <button
            type="button"
            onClick={() => handleAction(onDelete)}
            className="flex w-full items-center gap-3
                       rounded-md px-3 py-2 text-left
                       text-sm text-red-400
                       transition-colors
                       hover:bg-red-500/10"
          >
            <Trash2 size={15} />
            Delete
          </button>
        </div>
      )}
    </div>
  );
}