import { create } from "zustand";

export type FontSize = "sm" | "md" | "lg";
export type Measure = "compact" | "comfortable" | "wide";

type ReadingPreferences = {
  fontSize: FontSize;
  measure: Measure;
};

type ReadingState = ReadingPreferences & {
  setFontSize: (fontSize: FontSize) => void;
  setMeasure: (measure: Measure) => void;
  hydrate: (prefs: Partial<ReadingPreferences>) => void;
};

const storageKey = "reading-preferences";

function safeParsePrefs(raw: string | null): Partial<ReadingPreferences> {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as Partial<ReadingPreferences>;
    return parsed ?? {};
  } catch {
    return {};
  }
}

const defaultPrefs: ReadingPreferences = {
  fontSize: "md",
  measure: "comfortable",
};

export const useReadingStore = create<ReadingState>((set) => ({
  ...defaultPrefs,
  setFontSize: (fontSize) => set({ fontSize }),
  setMeasure: (measure) => set({ measure }),
  hydrate: (prefs) => set((state) => ({ ...state, ...prefs })),
}));

export function initReadingPreferences() {
  const prefs = safeParsePrefs(localStorage.getItem(storageKey));
  useReadingStore.getState().hydrate(prefs);
  const unsub = useReadingStore.subscribe((state) => {
    const next: ReadingPreferences = { fontSize: state.fontSize, measure: state.measure };
    localStorage.setItem(storageKey, JSON.stringify(next));
  });
  return () => unsub();
}

