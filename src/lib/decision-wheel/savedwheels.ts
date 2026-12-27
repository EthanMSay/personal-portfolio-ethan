import type {
  SavedWheel,
  WheelLibrary,
  WheelSettings,
} from "./types";

import { parseSettings } from "./storage";

const STORAGE_KEY = "playground-decision-wheel-library";
const STORAGE_EVENT = "wheel-library-change";

const DEFAULT_LIBRARY: WheelLibrary = {
  activeWheelId: null,
  activeTemplateId: null,
  wheels: [],
};

const DEFAULT_SNAPSHOT = JSON.stringify(DEFAULT_LIBRARY);

// Subscribe to library changes.
export function subscribeLibrary(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

// Retrieve the current library snapshot.
export function getLibrarySnapshot(): string {
  try {
    return (
      localStorage.getItem(STORAGE_KEY) ??
      DEFAULT_SNAPSHOT
    );
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

// Used during server-side rendering.
export function getLibraryServerSnapshot(): string {
  return DEFAULT_SNAPSHOT;
}

// Convert stored JSON into a wheel library.
export function parseLibrary(raw: string): WheelLibrary {
  try {
    const parsed = JSON.parse(raw);

    if (!parsed || !Array.isArray(parsed.wheels)) {
      return DEFAULT_LIBRARY;
    }

    const wheels: SavedWheel[] = parsed.wheels
      .filter(
        (wheel: SavedWheel) =>
          wheel &&
          typeof wheel.id === "string" &&
          typeof wheel.name === "string" &&
          wheel.settings &&
          Array.isArray(wheel.settings.entries)
      )
      .map((wheel: SavedWheel) => ({
        id: wheel.id,
        name: wheel.name,
        settings: parseSettings(
          JSON.stringify(wheel.settings)
        ),
        createdAt: Number.isFinite(wheel.createdAt)
          ? wheel.createdAt
          : 0,
        updatedAt: Number.isFinite(wheel.updatedAt)
          ? wheel.updatedAt
          : 0,
      }));

    const activeWheelId = wheels.some(
      (wheel) => wheel.id === parsed.activeWheelId
    )
      ? parsed.activeWheelId
      : null;

    return {
        activeWheelId,
        activeTemplateId:
            activeWheelId === null &&
            typeof parsed.activeTemplateId === "string"
            ? parsed.activeTemplateId
            : null,
        wheels,
    };
  } catch {
    return DEFAULT_LIBRARY;
  }
}

// Persist the wheel library.
export function saveLibrary(
  library: WheelLibrary
): boolean {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(library)
    );

    window.dispatchEvent(new Event(STORAGE_EVENT));

    return true;
  } catch {
    return false;
  }
}

// Create a new saved wheel.
export function createSavedWheel(
  name: string,
  settings: WheelSettings
): SavedWheel {
  const now = Date.now();

  return {
    id: crypto.randomUUID(),
    name: name.trim() || "Untitled Wheel",
    settings: structuredClone(settings),
    createdAt: now,
    updatedAt: now,
  };
}

export function addSavedWheel(
  library: WheelLibrary,
  wheel: SavedWheel
): WheelLibrary {
  return {
    ...library,
    activeWheelId: wheel.id,
    activeTemplateId: null,
    wheels: [...library.wheels, wheel],
  };
}

export function updateSavedWheel(
  library: WheelLibrary,
  id: string,
  settings: WheelSettings
): WheelLibrary {
  return {
    ...library,
    wheels: library.wheels.map((wheel) =>
      wheel.id === id
        ? {
            ...wheel,
            settings: structuredClone(settings),
            updatedAt: Date.now(),
          }
        : wheel
    ),
  };
}

export function renameSavedWheel(
  library: WheelLibrary,
  id: string,
  name: string
): WheelLibrary {
  const trimmedName = name.trim();

  if (!trimmedName) return library;

  return {
    ...library,
    wheels: library.wheels.map((wheel) =>
      wheel.id === id
        ? {
            ...wheel,
            name: trimmedName,
            updatedAt: Date.now(),
          }
        : wheel
    ),
  };
}

export function deleteSavedWheel(
  library: WheelLibrary,
  id: string
): WheelLibrary {
  return {
    ...library,
    activeWheelId:
      library.activeWheelId === id
        ? null
        : library.activeWheelId,
    wheels: library.wheels.filter(
      (wheel) => wheel.id !== id
    ),
  };
}

export function duplicateSavedWheel(
  library: WheelLibrary,
  id: string
): WheelLibrary {
  const original = library.wheels.find(
    (wheel) => wheel.id === id
  );

  if (!original) return library;

  const duplicate = createSavedWheel(
    `${original.name} (Copy)`,
    original.settings
  );

  return addSavedWheel(library, duplicate);
}

export function setActiveWheel(
  library: WheelLibrary,
  id: string | null
): WheelLibrary {
  if (
    id !== null &&
    !library.wheels.some((wheel) => wheel.id === id)
  ) {
    return library;
  }

  return {
    ...library,
    activeWheelId: id,
    activeTemplateId: null,
  };
}

export function setActiveTemplate(
  library: WheelLibrary,
  id: string
): WheelLibrary {
  return {
    ...library,
    activeWheelId: null,
    activeTemplateId: id,
  };
}

export function getActiveWheel(
  library: WheelLibrary
): SavedWheel | null {
  return (
    library.wheels.find(
      (wheel) => wheel.id === library.activeWheelId
    ) ?? null
  );
}