import type { Locale, Theme, ThemePreference } from "../content/portfolio";

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function availableStorage(): StorageLike | undefined {
  try {
    return typeof window === "undefined" ? undefined : window.localStorage;
  } catch {
    return undefined;
  }
}

function read(storage: StorageLike | undefined, key: string): string | null {
  try {
    return (storage ?? availableStorage())?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function write(storage: StorageLike | undefined, key: string, value: string): void {
  try {
    (storage ?? availableStorage())?.setItem(key, value);
  } catch {
    // Preferences are optional; blocked storage must not break the interface.
  }
}

export function readSavedTheme(storage?: StorageLike): ThemePreference {
  const value = read(storage, "portfolio-theme");
  return value === "light" || value === "dark" || value === "system" ? value : "system";
}

export function readSavedLocale(storage?: StorageLike): Locale {
  return read(storage, "portfolio-locale") === "uk" ? "uk" : "en";
}

export function saveThemePreference(value: ThemePreference, storage?: StorageLike): void {
  write(storage, "portfolio-theme", value);
}

export function saveLocalePreference(value: Locale, storage?: StorageLike): void {
  write(storage, "portfolio-locale", value);
}

export function resolveTheme(savedTheme: ThemePreference, systemTheme: Theme): Theme {
  return savedTheme === "light" || savedTheme === "dark" ? savedTheme : systemTheme;
}

