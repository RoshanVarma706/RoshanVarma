import { useCallback, useState } from "react";

const STORAGE_KEY = "rdd:shortlist";

function readShortlist(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

function writeShortlist(ids: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Storage unavailable (private mode) — shortlist just won't persist.
  }
}

/** Lightweight per-browser shortlist of catalog items (no account needed). */
export function useShortlist() {
  const [ids, setIds] = useState<string[]>(readShortlist);

  const toggle = useCallback((id: string) => {
    setIds((current) => {
      const next = current.includes(id)
        ? current.filter((existing) => existing !== id)
        : [...current, id];
      writeShortlist(next);
      return next;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setIds((current) => {
      const next = current.filter((existing) => existing !== id);
      writeShortlist(next);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setIds([]);
    writeShortlist([]);
  }, []);

  return { ids, toggle, remove, clear };
}
