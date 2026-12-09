import { describe, expect, it } from "vitest";
import { engineeringCases } from "../content/engineeringCases";
import { traceStories } from "../content/interactiveStories";
import { getScenarioSnapshot, paymentScenarios } from "./paymentFlow";

describe("engineering case registry", () => {
  it("registers the four anonymous capability stories", () => {
    expect(engineeringCases.map((item) => item.id)).toEqual([
      "transactional-ledger",
      "tenant-event-pipeline",
      "trade-execution",
      "map-discovery",
    ]);
    for (const item of engineeringCases) {
      expect(item.title.en).toBeTruthy();
      expect(item.title.uk).toBeTruthy();
      expect(item.capabilities).toHaveLength(4);
      expect(item.evidence.en).toBeTruthy();
      expect(item.evidence.uk).toBeTruthy();
    }
  });

  it("keeps animation copy free of specific company and provider names", () => {
    const copy = [
      ...paymentScenarios.flatMap((scenario) => [
        scenario.title.en,
        scenario.description.en,
        ...scenario.steps.flatMap((step) => [step.label.en, step.detail.en, step.source?.en ?? ""]),
      ]),
      ...traceStories.flatMap((story) => [
        story.title.en,
        story.description.en,
        ...story.scenarios.flatMap((scenario) => [
          scenario.title.en,
          ...scenario.nodes.map((node) => node.en),
          ...scenario.steps.flatMap((step) => [step.label.en, step.detail.en, ...step.facts.flatMap((fact) => [fact.label.en, fact.value.en])]),
        ]),
      ]),
    ].join(" ");

    for (const name of ["ApeDex", "Digwex", "Evoverse", "DrumN", "Fireblocks", "CCPayment", "PayControl", "Meld", "Mesh", "Jito"]) {
      expect(copy).not.toContain(name);
    }
  });

  it("includes initiation before the normalized and settled payment events", () => {
    const scenario = paymentScenarios.find((item) => item.id === "successful-deposit")!;
    expect(scenario.steps.map((step) => step.id).slice(0, 3)).toEqual([
      "deposit-initiated",
      "deposit-received",
      "deposit-normalized",
    ]);
    expect(scenario.eventSource.en).toBe("Payment provider");
  });

  it("provides all four scenarios in English and Ukrainian", () => {
    expect(paymentScenarios.map((scenario) => scenario.id)).toEqual([
      "successful-deposit",
      "duplicate-webhook",
      "fiat-onramp",
      "withdrawal",
    ]);
    for (const scenario of paymentScenarios) {
      expect(scenario.title.en).toBeTruthy();
      expect(scenario.title.uk).toBeTruthy();
      expect(scenario.steps.length).toBeGreaterThan(1);
    }
  });
});

describe("payment flow snapshots", () => {
  it("adds one ledger credit and balance change for a successful deposit", () => {
    const scenario = paymentScenarios.find((item) => item.id === "successful-deposit")!;
    const snapshot = getScenarioSnapshot(scenario, scenario.steps.length - 1, "en");

    expect(snapshot.balanceCents).toBe(scenario.initialBalanceCents + 2499);
    expect(snapshot.ledgerEntries).toHaveLength(1);
    expect(snapshot.ledgerEntries[0].kind).toBe("credit");
    expect(snapshot.isComplete).toBe(true);
  });

  it("keeps a duplicate webhook from adding another ledger entry or crediting again", () => {
    const scenario = paymentScenarios.find((item) => item.id === "duplicate-webhook")!;
    const firstSettlement = getScenarioSnapshot(scenario, 4, "en");
    const duplicateHandled = getScenarioSnapshot(scenario, scenario.steps.length - 1, "en");

    expect(firstSettlement.balanceCents).toBe(scenario.initialBalanceCents + 2499);
    expect(duplicateHandled.balanceCents).toBe(firstSettlement.balanceCents);
    expect(firstSettlement.ledgerEntries).toHaveLength(1);
    expect(duplicateHandled.ledgerEntries).toHaveLength(1);
    expect(duplicateHandled.currentStep.status).toBe("ignored");
  });

  it("does not credit the balance on fiat confirmation before txHash correlation", () => {
    const scenario = paymentScenarios.find((item) => item.id === "fiat-onramp")!;
    const fiatConfirmed = getScenarioSnapshot(scenario, 2, "en");
    const cryptoSettled = getScenarioSnapshot(scenario, scenario.steps.length - 1, "en");

    expect(fiatConfirmed.balanceCents).toBe(scenario.initialBalanceCents);
    expect(fiatConfirmed.ledgerEntries).toHaveLength(0);
    expect(fiatConfirmed.currentStep.status).toBe("waiting");
    expect(scenario.steps[3].source?.en).toBe("Crypto provider");
    expect(cryptoSettled.balanceCents).toBe(scenario.initialBalanceCents + 12000);
    expect(cryptoSettled.events.some((event) => event.id === "hash-correlated")).toBe(true);
  });

  it("verifies OTP before reservation, payout, and final settlement", () => {
    const scenario = paymentScenarios.find((item) => item.id === "withdrawal")!;
    const ids = scenario.steps.map((step) => step.id);
    const otpIndex = ids.indexOf("otp-verified");
    const reserveIndex = ids.indexOf("funds-reserved");
    const payoutIndex = ids.indexOf("payout-requested");
    const settlementIndex = ids.indexOf("withdrawal-settled");
    const beforeOtp = getScenarioSnapshot(scenario, otpIndex - 1, "en");
    const reserved = getScenarioSnapshot(scenario, reserveIndex, "en");
    const settled = getScenarioSnapshot(scenario, settlementIndex, "en");
    const duplicate = getScenarioSnapshot(scenario, scenario.steps.length - 1, "en");

    expect(otpIndex).toBeLessThan(reserveIndex);
    expect(reserveIndex).toBeLessThan(payoutIndex);
    expect(payoutIndex).toBeLessThan(settlementIndex);
    expect(beforeOtp.reservedCents).toBe(0);
    expect(scenario.steps[0].source?.en).toBe("User");
    expect(scenario.steps[1].source?.en).toBe("OTP verification");
    expect(reserved.balanceCents).toBe(scenario.initialBalanceCents);
    expect(reserved.availableCents).toBe(scenario.initialBalanceCents - 18000);
    expect(settled.balanceCents).toBe(scenario.initialBalanceCents - 18000);
    expect(duplicate.balanceCents).toBe(settled.balanceCents);
    expect(duplicate.ledgerEntries.filter((entry) => entry.kind === "debit")).toHaveLength(1);
  });
});
