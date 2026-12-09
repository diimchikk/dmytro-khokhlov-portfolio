import { describe, expect, it } from "vitest";
import { copy } from "./portfolio";

describe("portfolio shell copy", () => {
  it("introduces the payment architecture in both supported languages", () => {
    expect(copy.en.hero.title).toContain("payment path");
    expect(copy.uk.hero.title).toContain("платіжний потік");
    expect(copy.en.hero.primary).toBeTruthy();
    expect(copy.uk.hero.primary).toBeTruthy();
  });

  it("keeps navigation and the engineering approach available in both languages", () => {
    for (const locale of ["en", "uk"] as const) {
      expect(copy[locale].nav.work).toBeTruthy();
      expect(copy[locale].nav.approach).toBeTruthy();
      expect(copy[locale].nav.about).toBeTruthy();
      expect(copy[locale].nav.contact).toBeTruthy();
      expect(copy[locale].approach.steps).toHaveLength(3);
    }
  });
});
