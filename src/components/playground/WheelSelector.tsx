"use client";

import WheelActions from "./WheelActions";
import { Plus, Save } from "lucide-react";

import type {
  SavedWheel,
  WheelTemplate,
} from "@/lib/decision-wheel/types";

type WheelSelectorProps = {
  wheels: SavedWheel[];
  templates: readonly WheelTemplate[];
  activeWheelId: string | null;
  activeTemplateId: string | null;
  disabled: boolean;
  onSelectWheel: (id: string) => void;
  onSelectTemplate: (id: string) => void;
  onNew: () => void;
  onSave: () => void;
  onRename: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
};

export default function WheelSelector({
  wheels,
  templates,
  activeWheelId,
  activeTemplateId,
  disabled,
  onSelectWheel,
  onSelectTemplate,
  onNew,
  onSave,
  onRename,
  onDuplicate,
  onDelete,
}: WheelSelectorProps) {
  const selectedValue = activeWheelId
    ? `saved:${activeWheelId}`
    : activeTemplateId
      ? `template:${activeTemplateId}`
      : "draft";

  return (
    <div className="grid grid-cols-[1fr_1fr_auto]
                items-center gap-2
                sm:flex sm:flex-wrap">
      <select
        aria-label="Select a wheel"
        value={selectedValue}
        disabled={disabled}
        onChange={(event) => {
          const value = event.target.value;

          if (value.startsWith("saved:")) {
            onSelectWheel(value.slice(6));
          } else if (value.startsWith("template:")) {
            onSelectTemplate(value.slice(9));
          }
        }}
        className="col-span-full w-full min-w-0
                    sm:w-auto sm:flex-1 rounded-lg
                    border border-border bg-surface
                    px-4 py-2.5 text-sm
                    outline-none transition-colors
                    focus:border-accent
                    disabled:opacity-40"
      >
        <option value="draft" disabled>
          Unsaved wheel
        </option>

        {wheels.length > 0 && (
          <optgroup label="My wheels">
            {wheels.map((wheel) => (
              <option
                key={wheel.id}
                value={`saved:${wheel.id}`}
              >
                {wheel.name}
              </option>
            ))}
          </optgroup>
        )}

        <optgroup label="Default templates">
          {templates.map((template) => (
            <option
              key={template.id}
              value={`template:${template.id}`}
            >
              {template.name}
            </option>
          ))}
        </optgroup>
      </select>

      <button
        type="button"
        onClick={onNew}
        disabled={disabled}
        className="w-full sm:w-auto
                    inline-flex items-center justify-center
                   gap-2 rounded-lg border border-border
                   px-4 py-2.5 text-sm text-muted
                   transition-colors hover:text-foreground
                   disabled:opacity-40"
      >
        <Plus size={15} />
        New
      </button>

      <button
        type="button"
        onClick={onSave}
        disabled={disabled}
        className="w-full sm:w-auto
                    inline-flex items-center justify-center
                   gap-2 rounded-lg border border-border
                   px-4 py-2.5 text-sm text-muted
                   transition-colors hover:text-foreground
                   disabled:opacity-40"
      >
        <Save size={15} />
        Save as
      </button>
      <WheelActions
        key={activeWheelId ?? "draft"}
        disabled={disabled || !activeWheelId}
        onRename={onRename}
        onDuplicate={onDuplicate}
        onDelete={onDelete}
      />
    </div>
  );
}