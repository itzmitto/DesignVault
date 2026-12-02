import { useEffect, useState } from "react";

export function useStoredState<T>(
  key: string,
  fallback: T,
  isValid: (value: unknown) => value is T,
) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      const stored: unknown = raw === null ? null : JSON.parse(raw);
      return isValid(stored) ? stored : fallback;
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // shortcut: preferences last for this visit when the browser refuses storage.
    }
  }, [key, value]);

  return [value, setValue] as const;
}
