import { useCallback, useEffect, useState } from "react";
import { NOTES_STORAGE_KEY } from "../constants/calendarConstants.js";

/**
 * @returns {readonly [Record<string, string[]>, (updater: (prev: Record<string, string[]>) => Record<string, string[]>) => void]}
 */
export const usePersistedNotes = () => {
  const [notes, setNotesState] = useState(() => {
    if (typeof window === "undefined") return {};
    try {
      const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)
        ? parsed
        : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      /* ignore quota / private mode */
    }
  }, [notes]);

  const setNotes = useCallback(
    (updater) => {
      setNotesState((prev) => updater(prev));
    },
    [],
  );

  return [notes, setNotes];
};
