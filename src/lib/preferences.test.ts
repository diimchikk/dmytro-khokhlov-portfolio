import { describe, expect, it } from "vitest";
import { readSavedLocale, readSavedTheme, resolveTheme, type StorageLike } from "./preferences";

function makeStorage(initial: Record<string, string> = {}): StorageLike {
  const values = new Map(Object.entries(initial));

  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

describe("saved preferences", () => {
  it("rejects invalid values and defaults to the dark presentation", () => {
    const storage = makeStorage({ "portfolio-theme": "neon", "portfolio-locale": "ru" });

    expect(readSavedTheme(storage)).toBe("dark");
    expect(readSavedLocale(storage)).toBe("en");
    expect(resolveTheme(readSavedTheme(storage), "light")).toBe("dark");
  });

  it("tolerates storage APIs that throw", () => {
    const storage: StorageLike = {
      getItem: () => { throw new Error("storage disabled"); },
      setItem: () => { throw new Error("storage disabled"); },
    };

    expect(readSavedTheme(storage)).toBe("dark");
    expect(readSavedLocale(storage)).toBe("en");
  });
});
