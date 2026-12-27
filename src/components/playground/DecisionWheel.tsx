"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import {
  CheckCircle2,
  Circle,
  LayoutTemplate,
  AlertCircle,
  RotateCcw,
  Shuffle,
  Plus,
  X,
} from "lucide-react";

import type {
  WheelEntry,
  WheelMode,
  WheelSettings,
} from "@/lib/decision-wheel/types";

import {
  TAU,
  MAX_ENTRIES,
  MAX_WEIGHT,
  createEntry,
  normalizeWeight,
  parseEntries,
  getActiveEntries,
  getTotalWeight,
  getSegments,
  selectWinner,
  shuffleEntries,
  getRandomLandingAngle,
  getPointerSegmentIndex,
  areSettingsEqual,
} from "@/lib/decision-wheel/utils";

import {
  subscribe,
  getSnapshot,
  getServerSnapshot,
  getDefaultSettings,
  parseSettings,
  saveSettings,
} from "@/lib/decision-wheel/storage";

import { celebrateWinner } from "@/lib/decision-wheel/confetti";

import {
  initializeAudio,
  playTick,
  playWinnerSound,
} from "@/lib/decision-wheel/sound";

import WheelSelector from "./WheelSelector";

import {
  WHEEL_TEMPLATES,
  getTemplateSettings,
} from "@/lib/decision-wheel/templates";

import {
  subscribeLibrary,
  getLibrarySnapshot,
  getLibraryServerSnapshot,
  parseLibrary,
  saveLibrary,
  createSavedWheel,
  addSavedWheel,
  updateSavedWheel,
  setActiveWheel,
  setActiveTemplate,
  getActiveWheel,
  renameSavedWheel,
  duplicateSavedWheel,
  deleteSavedWheel,
} from "@/lib/decision-wheel/savedwheels";

import WheelDialog, {
  type WheelDialogMode,
} from "./WheelDialog";

import WheelConfirmDialog from "./WheelConfirmDialog";

const COLORS = [
  "#7185B5",
  "#A47C99",
  "#648E82",
  "#B39A72",
  "#8C80B5",
  "#AD777A",
  "#608FA9",
  "#87976A",
];

function drawWheel(
  canvas: HTMLCanvasElement | null,
  entries: WheelEntry[],
  angle: number
) {
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (!ctx) return;

  const size = canvas.width;
  const center = size / 2;
  const radius = center - 8;

  ctx.clearRect(0, 0, size, size);

  if (entries.length === 0) {
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, TAU);
    ctx.strokeStyle = "#7185B5";
    ctx.lineWidth = 2;
    ctx.stroke();
    return;
  }

  const segments = getSegments(entries);

  segments.forEach((segment, index) => {
    const startAngle =
      angle + segment.startAngle;

    const endAngle =
      angle + segment.endAngle;

    const segmentAngle =
      segment.endAngle - segment.startAngle;

    // Draw segment
    ctx.beginPath();
    ctx.moveTo(center, center);

    ctx.arc(
      center,
      center,
      radius,
      startAngle,
      endAngle
    );

    ctx.closePath();

    ctx.fillStyle = COLORS[index % COLORS.length];
    ctx.fill();

    ctx.strokeStyle = "rgba(0, 0, 0, 0.15)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Skip labels on extremely narrow segments.
    if (segmentAngle < 0.025) return;

    // Draw label
    ctx.save();
    ctx.translate(center, center);

    const middleAngle =
      (startAngle + endAngle) / 2;

    ctx.rotate(middleAngle);

    const fontSize = Math.max(
      10,
      Math.min(
        28,
        260 / entries.length,
        segmentAngle * radius * 0.35
      )
    );

    ctx.font = `600 ${fontSize}px sans-serif`;
    ctx.fillStyle = "#FFFFFF";
    ctx.textBaseline = "middle";

    let label = segment.entry.label;
    const maxWidth = radius * 0.7;

    while (
      ctx.measureText(label).width > maxWidth &&
      label.length > 2
    ) {
      label = label.slice(0, -2) + "…";
    }

    // Keep labels readable on both sides.
    if (Math.cos(middleAngle) < 0) {
      ctx.translate(radius - 24, 0);
      ctx.rotate(Math.PI);
      ctx.textAlign = "left";
      ctx.fillText(label, 0, 0);
    } else {
      ctx.textAlign = "right";
      ctx.fillText(label, radius - 24, 0);
    }

    ctx.restore();
  });

  // Center of the wheel
  ctx.beginPath();
  ctx.arc(center, center, 24, 0, TAU);
  ctx.fillStyle = "#202020";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(center, center, 8, 0, TAU);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
}

export default function DecisionWheel() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const angleRef = useRef(0);
  const frameRef = useRef(0);
  const spinningRef = useRef(false);

  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const savedSettings = useMemo(
    () => parseSettings(snapshot),
    [snapshot]
  );

  const librarySnapshot = useSyncExternalStore(
    subscribeLibrary,
    getLibrarySnapshot,
    getLibraryServerSnapshot
  );

  const library = useMemo(
    () => parseLibrary(librarySnapshot),
    [librarySnapshot]
  );

  const activeWheel = getActiveWheel(library);

  const activeTemplateId = library.activeTemplateId;

  const [storageError, setStorageError] =
    useState(false);
  
  const [dialog, setDialog] = useState<{
    mode: WheelDialogMode;
    initialName: string;
  } | null>(null);

  const [confirmation, setConfirmation] = useState<{
    title: string;
    description: string;
    confirmLabel: string;
    destructive?: boolean;
    action: () => void;
  } | null>(null);

  const [localSettings, setLocalSettings] =
    useState<WheelSettings | null>(null);

  const settings =
    activeWheel?.settings ??
    localSettings ??
    savedSettings;

  const hasUnsavedChanges = useMemo(() => {
    if (library.activeWheelId) {
      return false;
    }

    const template = WHEEL_TEMPLATES.find(
      (template) => template.id === activeTemplateId
    );

    if (template) {
      return !areSettingsEqual(
        settings,
        getTemplateSettings(template)
      );
    }

    return !areSettingsEqual(
      settings,
      getDefaultSettings()
    );
  }, [
    settings,
    library.activeWheelId,
    activeTemplateId,
  ]);

  const [spinning, setSpinning] = useState(false);

  const [winner, setWinner] =
    useState<string | null>(null);

  const options = useMemo(
    () =>
      getActiveEntries(
        settings.entries,
        settings.mode
      ),
    [settings.entries, settings.mode]
  );

  const totalWeight = getTotalWeight(options);

  function updateSettings(
    next: WheelSettings,
    clearWinner = true
  ) {
    if (spinningRef.current) return;

    if (library.activeWheelId) {
      const nextLibrary = updateSavedWheel(
        library,
        library.activeWheelId,
        next
      );

      if (!saveLibrary(nextLibrary)) {
        setStorageError(true);
        return;
      }
    }

    setLocalSettings(next);

    const saved = saveSettings(next);

    setStorageError(
      !saved && !library.activeWheelId
    );

    if (clearWinner) {
      setWinner(null);
    }
  }

  function loadTemplate(
    id: string,
    skipConfirmation = false
  ) {
    if (spinningRef.current) return;

    const template = WHEEL_TEMPLATES.find(
      (template) => template.id === id
    );

    if (!template) return;

    if (hasUnsavedChanges && !skipConfirmation) {
      setConfirmation({
        title: "Unsaved wheel",
        description:
          "Your current wheel contains unsaved changes. Switching wheels will discard these changes.",
        confirmLabel: "Switch wheel",
        action: () => loadTemplate(id, true),
      });

      return;
    }

    const nextSettings = getTemplateSettings(template);

    const nextLibrary = setActiveTemplate(
      library,
      id
    );

    if (!saveLibrary(nextLibrary)) {
      setStorageError(true);
      return;
    }

    setLocalSettings(nextSettings);
    setStorageError(!saveSettings(nextSettings));

    angleRef.current = 0;
    setWinner(null);
  }

  function loadSavedWheel(
    id: string,
    skipConfirmation = false
  ) {
    if (spinningRef.current) return;
    if (library.activeWheelId === id) return;

    const wheel = library.wheels.find(
      (wheel) => wheel.id === id
    );

    if (!wheel) return;

    if (hasUnsavedChanges && !skipConfirmation) {
      setConfirmation({
        title: "Unsaved wheel",
        description:
          "Your current wheel contains unsaved changes. Switching wheels will discard these changes.",
        confirmLabel: "Switch wheel",
        action: () => loadSavedWheel(id, true),
      });

      return;
    }

    const nextLibrary = setActiveWheel(
      library,
      id
    );

    if (!saveLibrary(nextLibrary)) {
      setStorageError(true);
      return;
    }

    setStorageError(false);
    setLocalSettings(wheel.settings);
    saveSettings(wheel.settings);

    angleRef.current = 0;
    setWinner(null);
  }

  function newWheel() {
    loadTemplate("blank");
  }

  function saveCurrentWheel() {
    if (spinningRef.current) return;

    const template = WHEEL_TEMPLATES.find(
      (template) => template.id === activeTemplateId
    );

    setDialog({
      mode: "save",
      initialName: activeWheel
        ? `${activeWheel.name} (Copy)`.slice(0, 60)
        : template?.name ?? "My Wheel",
    });
  }

  function renameCurrentWheel() {
    if (spinningRef.current || !activeWheel) return;

    setDialog({
      mode: "rename",
      initialName: activeWheel.name,
    });
  }

  function duplicateCurrentWheel() {
    if (spinningRef.current || !activeWheel) return;

    const nextLibrary = duplicateSavedWheel(
      library,
      activeWheel.id
    );

    const duplicate = getActiveWheel(nextLibrary);

    if (!duplicate) return;

    if (!saveLibrary(nextLibrary)) {
      setStorageError(true);
      return;
    }

    setStorageError(false);
    setLocalSettings(duplicate.settings);
    saveSettings(duplicate.settings);

    setWinner(null);
  }

  function deleteCurrentWheel() {
    if (spinningRef.current || !activeWheel) return;

    setDialog({
      mode: "delete",
      initialName: activeWheel.name,
    });
  }

  function confirmWheelDialog(name: string) {
    if (!dialog || spinningRef.current) return;

    if (dialog.mode === "save") {
      if (!name.trim()) return;

      const wheel = createSavedWheel(
        name,
        settings
      );

      const nextLibrary = addSavedWheel(
        library,
        wheel
      );

      if (!saveLibrary(nextLibrary)) {
        setStorageError(true);
        setDialog(null);
        return;
      }

      setLocalSettings(wheel.settings);
      saveSettings(wheel.settings);
    }

    if (dialog.mode === "rename") {
      if (!activeWheel || !name.trim()) return;

      const nextLibrary = renameSavedWheel(
        library,
        activeWheel.id,
        name
      );

      if (!saveLibrary(nextLibrary)) {
        setStorageError(true);
        setDialog(null);
        return;
      }
    }

    if (dialog.mode === "delete") {
      if (!activeWheel) return;

      const currentSettings = structuredClone(settings);

      const nextLibrary = deleteSavedWheel(
        library,
        activeWheel.id
      );

      if (!saveLibrary(nextLibrary)) {
        setStorageError(true);
        setDialog(null);
        return;
      }

      // Preserve the current wheel as an unsaved draft.
      setLocalSettings(currentSettings);
      setStorageError(!saveSettings(currentSettings));
      setDialog(null);
      return;
    }

    setStorageError(false);
    setDialog(null);
  }

  function updateText(text: string) {
    updateSettings({
      ...settings,
      text,
      entries: parseEntries(
        text,
        settings.entries
      ),
    });
  }

  function updateEntries(
    entries: WheelEntry[],
    clearWinner = true
  ) {
    updateSettings(
      {
        ...settings,
        entries,
        text: entries
          .map((entry) => entry.label)
          .join("\n"),
      },
      clearWinner
    );
  }

  function changeMode(mode: WheelMode) {
    updateSettings({
      ...settings,
      mode,
    });
  }

  function toggleRemoveWinner() {
    updateSettings(
      {
        ...settings,
        removeWinner: !settings.removeWinner,
      },
      false
    );
  }

  function toggleConfetti() {
    updateSettings(
      {
        ...settings,
        showConfetti: !settings.showConfetti,
      },
      false
    );
  }

  function toggleSound() {
    if (!settings.soundEnabled) {
      initializeAudio();
    }

    updateSettings(
      {
        ...settings,
        soundEnabled: !settings.soundEnabled,
      },
      false
    );
  }

  function updateEntry(
    id: string,
    changes: Partial<Pick<WheelEntry, "label" | "weight">>
  ) {
    updateEntries(
      settings.entries.map((entry) =>
        entry.id === id
          ? { ...entry, ...changes }
          : entry
      )
    );
  }

  function addEntry() {
    if (settings.entries.length >= MAX_ENTRIES) {
      return;
    }

    updateEntries([
      ...settings.entries,
      createEntry(""),
    ]);
  }

  function removeEntry(id: string) {
    updateEntries(
      settings.entries.filter(
        (entry) => entry.id !== id
      )
    );
  }

  function resetWeights() {
    updateEntries(
      settings.entries.map((entry) => ({
        ...entry,
        weight: 1,
      }))
    );
  }

  // Redraw when entries or weights change.
  useEffect(() => {
    if (spinningRef.current) return;

    drawWheel(
      canvasRef.current,
      options,
      angleRef.current
    );
  }, [options]);

  // Clean up animation when leaving the page.
  useEffect(() => {
    return () => {
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  function spin() {
    if (
      spinningRef.current ||
      options.length < 2
    ) {
      return;
    }

    const entries = [...options];
    const winnerIndex = selectWinner(entries);

    if (winnerIndex === -1) return;

    const segments = getSegments(entries);
    const winningSegment = segments[winnerIndex];

    if (settings.soundEnabled) {
      initializeAudio();
    }

    let previousSegmentIndex = getPointerSegmentIndex(
      segments,
      angleRef.current
    );

    let lastTickTime = -Infinity;

    spinningRef.current = true;
    setSpinning(true);
    setWinner(null);

    // Choose a random position within the winning segment.
    const landingAngle =
      getRandomLandingAngle(winningSegment);

    // Align the landing position with the pointer.
    const targetAngle =
      -Math.PI / 2 - landingAngle;

    const startAngle = angleRef.current;

    const remainingRotation =
      ((targetAngle - startAngle) % TAU + TAU) %
      TAU;

    const endAngle =
      startAngle + TAU * 5 + remainingRotation;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const duration = reducedMotion ? 1 : 4200;
    let startTime: number | null = null;

    function animate(now: number) {
      if (startTime === null) {
        startTime = now;
      }

      const progress = Math.min(
        (now - startTime) / duration,
        1
      );

      const eased =
        1 - Math.pow(1 - progress, 4);

      angleRef.current =
        startAngle +
        (endAngle - startAngle) * eased;

      if (settings.soundEnabled && !reducedMotion) {
        const currentSegmentIndex = getPointerSegmentIndex(
          segments,
          angleRef.current
        );

        if (
          currentSegmentIndex !== -1 &&
          currentSegmentIndex !== previousSegmentIndex
        ) {
          if (now - lastTickTime >= 35) {
            playTick();
            lastTickTime = now;
          }

          previousSegmentIndex = currentSegmentIndex;
        }
      }

      drawWheel(
        canvasRef.current,
        entries,
        angleRef.current
      );

      if (progress < 1) {
        frameRef.current =
          requestAnimationFrame(animate);
      } else {
        angleRef.current =
          ((endAngle % TAU) + TAU) % TAU;

        const winningEntry = entries[winnerIndex];

        setWinner(winningEntry.label);

        spinningRef.current = false;
        setSpinning(false);

        if (settings.soundEnabled) {
          window.setTimeout(() => {
            playWinnerSound();
          }, 100);
        }

        if (settings.showConfetti) {
          celebrateWinner();
        }

        if (settings.removeWinner && entries.length > 1) {
          updateEntries(
            settings.entries.filter(
              (entry) => entry.id !== winningEntry.id
            ),
            false
          );
        }
      }
    }

    frameRef.current =
      requestAnimationFrame(animate);
  }

  function shuffle() {
    if (spinningRef.current) return;

    const shuffled = shuffleEntries(settings.entries);
    updateEntries(shuffled);
  }

  function reset() {
    if (spinningRef.current) return;

    const template = WHEEL_TEMPLATES.find(
      (template) => template.id === activeTemplateId
    );

    const blankTemplate = WHEEL_TEMPLATES.find(
      (template) => template.id === "blank"
    );

    const defaults = template
      ? getTemplateSettings(template)
      : blankTemplate
        ? getTemplateSettings(blankTemplate)
        : getDefaultSettings();

    if (areSettingsEqual(settings, defaults)) {
      return;
    }

    setConfirmation({
      title: "Reset wheel?",
      description: activeWheel
        ? `This will clear all entries in "${activeWheel.name}" and automatically save the changes.`
        : template
          ? "This will restore the original template and discard your current changes."
          : "This will clear all entries and restore the default settings.",
      confirmLabel: "Reset wheel",
      destructive: true,
      action: () => {
        if (spinningRef.current) return;

        angleRef.current = 0;
        updateSettings(defaults);
      },
    });
  }

  return (
    <div className="space-y-6">
      <WheelSelector
        wheels={library.wheels}
        templates={WHEEL_TEMPLATES}
        activeWheelId={library.activeWheelId}
        activeTemplateId={activeTemplateId}
        disabled={spinning}
        onSelectWheel={loadSavedWheel}
        onSelectTemplate={loadTemplate}
        onNew={newWheel}
        onSave={saveCurrentWheel}
        onRename={renameCurrentWheel}
        onDuplicate={duplicateCurrentWheel}
        onDelete={deleteCurrentWheel}
      />

      {dialog && (
        <WheelDialog
          mode={dialog.mode}
          initialName={dialog.initialName}
          onClose={() => setDialog(null)}
          onConfirm={confirmWheelDialog}
        />
      )}

      {confirmation && (
        <WheelConfirmDialog
          title={confirmation.title}
          description={confirmation.description}
          confirmLabel={confirmation.confirmLabel}
          destructive={confirmation.destructive}
          onClose={() => setConfirmation(null)}
          onConfirm={() => {
            const action = confirmation.action;

            setConfirmation(null);
            action();
          }}
        />
      )}

      <div
        role="status"
        aria-live="polite"
        className="flex items-center gap-1.5
                  text-xs text-muted"
      >
        {storageError ? (
          <>
            <AlertCircle
              size={13}
              className="text-red-400"
            />
            Unable to save changes
          </>
        ) : activeWheel ? (
          <>
            <CheckCircle2
              size={13}
              className="text-emerald-500"
            />
            All changes saved
          </>
        ) : hasUnsavedChanges ? (
          <>
            <Circle
              size={10}
              className="fill-amber-500 text-amber-500"
            />
            Unsaved wheel · Save as to keep it
          </>
        ) : (
          <>
            <LayoutTemplate size={13} />
            {activeTemplateId
              ? "Default template"
              : "Current wheel"}
          </>
        )}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">

        {/* Wheel */}
        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={spin}
            disabled={spinning || options.length < 2}
            aria-label="Spin the decision wheel"
            className="relative w-full max-w-[480px]
                      cursor-pointer rounded-full
                      transition-[filter] duration-200
                      enabled:hover:brightness-110
                      enabled:active:brightness-95
                      focus-visible:outline-2
                      focus-visible:outline-accent
                      focus-visible:outline-offset-4
                      motion-reduce:transition-none
                      disabled:cursor-default"
          >
            {/* Pointer */}
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-0 z-10
                        h-0 w-0 -translate-x-1/2
                        border-l-[12px] border-r-[12px]
                        border-t-[28px]
                        border-l-transparent
                        border-r-transparent
                        border-t-foreground"
            />

            <canvas
              ref={canvasRef}
              width={960}
              height={960}
              className="aspect-square w-full
                        transition-[filter] duration-200
                        motion-reduce:transition-none"
              aria-hidden="true"
            />
          </button>

          {/* Winner */}
          <div
            aria-live="polite"
            className="mt-2 min-h-[56px] w-full text-center"
          >
            {winner ? (
              <>
                <p className="font-mono text-xs uppercase
                              tracking-widest text-muted">
                  The wheel has spoken
                </p>

                <p className="mt-1 text-2xl font-bold text-accent">
                  {winner}!
                </p>
              </>
            ) : (
              <p className="mt-2 text-xs text-muted">
                {spinning
                  ? "Spinning..."
                  : options.length < 2
                    ? "Add at least two entries to spin."
                    : "Click the wheel to spin"}
              </p>
            )}
          </div>

          {/* Wheel actions */}
          <div className="mt-2 w-full max-w-[480px]">
            <button
              type="button"
              onClick={spin}
              disabled={spinning || options.length < 2}
              className="w-full rounded-lg bg-accent
                        px-5 py-2.5 font-medium text-white
                        transition-opacity hover:opacity-90
                        disabled:cursor-not-allowed
                        disabled:opacity-40"
            >
              {spinning ? "Spinning..." : "Spin the wheel"}
            </button>

            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={shuffle}
                disabled={spinning}
                className="flex items-center justify-center
                          gap-2 rounded-lg border border-border
                          px-4 py-2 text-sm text-muted
                          transition-colors hover:text-foreground
                          disabled:opacity-40"
              >
                <Shuffle size={15} />
                Shuffle
              </button>

              <button
                type="button"
                onClick={reset}
                disabled={spinning}
                className="flex items-center justify-center
                          gap-2 rounded-lg border border-border
                          px-4 py-2 text-sm text-muted
                          transition-colors hover:text-foreground
                          disabled:opacity-40"
              >
                <RotateCcw size={15} />
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="rounded-xl border border-border
                        bg-surface p-4 sm:p-5">

          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              Your options
            </h2>

            <span className="text-xs text-muted">
              {options.length} entries
            </span>
          </div>

          {/* Mode selector */}
          <div className="mt-5 grid grid-cols-2 gap-1
                          rounded-lg border border-border
                          bg-background p-1">

            {(["simple", "weighted"] as const).map(
              (mode) => (
                <button
                  key={mode}
                  type="button"
                  disabled={spinning}
                  aria-pressed={settings.mode === mode}
                  onClick={() => changeMode(mode)}
                  className={`rounded-md px-3 py-2 text-sm
                              font-medium transition-colors
                              disabled:opacity-50 ${
                    settings.mode === mode
                      ? "bg-accent/15 text-accent"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {mode === "simple"
                    ? "Simple"
                    : "Weighted"}
                </button>
              )
            )}
          </div>

          {/* Simple editor */}
          {settings.mode === "simple" && (
            <>
              <p className="mt-4 text-sm text-muted">
                Enter one option per line, up to 50 options.
                All entries have an equal chance.
              </p>

              <textarea
                id="wheel-options"
                aria-label="Wheel options"
                value={settings.text}
                disabled={spinning}
                onChange={(event) =>
                  updateText(event.target.value)
                }
                className="mt-4 min-h-[240px] w-full
                          resize-y rounded-lg
                          border border-border
                          bg-background p-4
                          text-sm leading-7
                          outline-none transition-colors
                          focus:border-accent
                          disabled:opacity-50"
                placeholder={"Option 1\nOption 2\nOption 3"}
              />
            </>
          )}

          {/* Weighted editor */}
          {settings.mode === "weighted" && (
            <div className="mt-4">

              <p className="text-sm leading-relaxed
                            text-muted">
                Higher weights increase an entry&apos;s
                chance of being selected.
              </p>

              {/* Column headings */}
              <div className="mt-5 grid
                              grid-cols-[minmax(0,1fr)_64px_52px_24px]
                              gap-2 text-[10px] uppercase
                              tracking-wider text-muted">
                <span>Entry</span>
                <span className="text-center">Weight</span>
                <span className="text-right">Chance</span>
                <span />
              </div>

              {/* Entries */}
              <div className="mt-2 
                              max-h-[clamp(160px,30dvh,280px)]
                              space-y-2 overflow-y-auto
                              pr-1">

                {settings.entries.map((entry) => {
                  const activeIndex = options.findIndex(
                    (option) => option.id === entry.id
                  );

                  const probability =
                    activeIndex !== -1 && totalWeight > 0
                      ? (entry.weight / totalWeight) * 100
                      : 0;

                  return (
                    <div
                      key={entry.id}
                      className="grid items-center
                                grid-cols-[minmax(0,1fr)_64px_52px_24px]
                                gap-2"
                    >
                      {/* Label */}
                      <div className="relative min-w-0">
                        <span
                          className="absolute left-3 top-1/2
                                    h-2 w-2 -translate-y-1/2
                                    rounded-full"
                          style={{
                            backgroundColor:
                              activeIndex >= 0
                                ? COLORS[
                                    activeIndex % COLORS.length
                                  ]
                                : "transparent",
                          }}
                        />

                        <input
                          type="text"
                          aria-label="Entry name"
                          value={entry.label}
                          disabled={spinning}
                          onChange={(event) =>
                            updateEntry(entry.id, {
                              label: event.target.value,
                            })
                          }
                          placeholder="New entry"
                          className="w-full rounded-md
                                    border border-border
                                    bg-background py-1.5
                                    pl-7 pr-2 text-sm
                                    outline-none
                                    focus:border-accent"
                        />
                      </div>

                      {/* Weight */}
                      <input
                        type="number"
                        min={1}
                        max={MAX_WEIGHT}
                        step={1}
                        aria-label={`Weight for ${entry.label}`}
                        value={entry.weight}
                        disabled={spinning}
                        onChange={(event) =>
                          updateEntry(entry.id, {
                            weight: normalizeWeight(
                              Number(event.target.value)
                            ),
                          })
                        }
                        className="w-full rounded-md
                                  border border-border
                                  bg-background px-2 py-1.5
                                  text-center text-sm
                                  outline-none
                                  focus:border-accent"
                      />

                      {/* Probability */}
                      <span className="text-right text-xs
                                      tabular-nums text-muted">
                        {probability.toFixed(1)}%
                      </span>

                      {/* Remove */}
                      <button
                        type="button"
                        disabled={spinning}
                        aria-label={`Remove ${entry.label}`}
                        onClick={() =>
                          removeEntry(entry.id)
                        }
                        className="flex items-center
                                  justify-center
                                  text-muted transition-colors
                                  hover:text-red-400
                                  disabled:opacity-40"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Weighted actions */}
              <div className="mt-4 flex flex-wrap
                              items-center justify-between
                              gap-3">
                <button
                  type="button"
                  onClick={addEntry}
                  disabled={
                    spinning ||
                    settings.entries.length >= MAX_ENTRIES
                  }
                  className="inline-flex items-center
                            gap-2 text-sm text-accent
                            hover:opacity-80
                            disabled:opacity-40"
                >
                  <Plus size={15} />
                  Add entry
                </button>

                <button
                  type="button"
                  onClick={resetWeights}
                  disabled={spinning}
                  className="text-xs text-muted
                            hover:text-foreground
                            disabled:opacity-40"
                >
                  Reset weights
                </button>
              </div>

              <div className="mt-4 flex justify-between
                              border-t border-border pt-4
                              text-xs text-muted">
                <span>Total weight</span>
                <span className="tabular-nums">
                  {totalWeight}
                </span>
              </div>
            </div>
          )}

          {/* Wheel settings */}
          <div className="mt-5 border-t border-border pt-5">
            <h3 className="text-xs font-medium uppercase
                          tracking-wider text-muted">
              Settings
            </h3>

            <div className="mt-4 flex items-center
                            justify-between gap-4">

              <div>
                <p
                  id="remove-winner-label"
                  className="text-sm font-medium"
                >
                  Remove winner after spinning
                </p>

                <p
                  id="remove-winner-description"
                  className="mt-1 text-xs text-muted"
                >
                  Automatically remove the selected entry.
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={settings.removeWinner}
                aria-labelledby="remove-winner-label"
                aria-describedby="remove-winner-description"
                disabled={spinning}
                onClick={toggleRemoveWinner}
                className={`relative inline-flex h-6 w-11
                            shrink-0 items-center rounded-full
                            transition-colors
                            focus-visible:outline-2
                            focus-visible:outline-accent
                            focus-visible:outline-offset-2
                            disabled:opacity-40 ${
                  settings.removeWinner
                    ? "bg-accent"
                    : "bg-muted/30"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4
                              rounded-full bg-white
                              transition-transform ${
                    settings.removeWinner
                      ? "translate-x-6"
                      : "translate-x-1"
                  }`}
                />
              </button>

              {/* Confetti setting */}
              <div className="mt-3 flex items-center
                              justify-between gap-4">
                <div>
                  <p
                    id="show-confetti-label"
                    className="text-sm font-medium"
                  >
                    Show confetti
                  </p>

                  <p
                    id="show-confetti-description"
                    className="mt-1 text-xs text-muted"
                  >
                    Celebrate when a winner is selected.
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.showConfetti}
                  aria-labelledby="show-confetti-label"
                  aria-describedby="show-confetti-description"
                  disabled={spinning}
                  onClick={toggleConfetti}
                  className={`relative inline-flex h-6 w-11
                              shrink-0 items-center rounded-full
                              transition-colors
                              focus-visible:outline-2
                              focus-visible:outline-accent
                              focus-visible:outline-offset-2
                              disabled:opacity-40 ${
                    settings.showConfetti
                      ? "bg-accent"
                      : "bg-muted/30"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4
                                rounded-full bg-white
                                transition-transform ${
                      settings.showConfetti
                        ? "translate-x-6"
                        : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              {/* Sound setting */}
              <div className="mt-3 flex items-center
                              justify-between gap-4">
                <div>
                  <p
                    id="sound-enabled-label"
                    className="text-sm font-medium"
                  >
                    Spinning sound
                  </p>

                  <p
                    id="sound-enabled-description"
                    className="mt-1 text-xs text-muted"
                  >
                    Play a ticking sound while spinning.
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.soundEnabled}
                  aria-labelledby="sound-enabled-label"
                  aria-describedby="sound-enabled-description"
                  disabled={spinning}
                  onClick={toggleSound}
                  className={`relative inline-flex h-6 w-11
                              shrink-0 items-center rounded-full
                              transition-colors
                              focus-visible:outline-2
                              focus-visible:outline-accent
                              focus-visible:outline-offset-2
                              disabled:opacity-40 ${
                    settings.soundEnabled
                      ? "bg-accent"
                      : "bg-muted/30"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4
                                rounded-full bg-white
                                transition-transform ${
                      settings.soundEnabled
                        ? "translate-x-6"
                        : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* <p className="mt-5 text-center text-xs text-muted">
            {storageError
              ? "Your latest changes could not be saved."
              : activeWheel
                ? `Changes to "${activeWheel.name}" are saved automatically.`
                : "Your current draft is stored on this device. Save it to keep it in My wheels."}
          </p> */}
        </div>
      </div>
    </div>
  );
}