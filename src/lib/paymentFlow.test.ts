import { describe, expect, it } from "vitest";
import { engineeringCases } from "../content/engineeringCases";
import { getScenarioSnapshot, paymentScenarios } from "./paymentFlow";

describe("engineering case registry", () => {
  it("registers the single ApeDex payment architecture case and its six providers", () => {
    expect(engineeringCases).toHaveLength(1);
    expect(engineeringCases[0]).toMatchObject({
      id: "transactional-ledger",
      product: "ApeDex",
      company: "Digwex",
      visualization: "payment-flow",
    });
    expect(engineeringCases[0].providers).toEqual(["Fireblocks", "CCPayment", "PayControl", "Skinify", "Meld", "Mesh"]);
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
    expect(scenario.steps[3].source).toBe("Crypto provider");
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
    expect(scenario.steps[0].source).toBe("User");
    expect(scenario.steps[1].source).toBe("OTP verification");
    expect(reserved.balanceCents).toBe(scenario.initialBalanceCents);
    expect(reserved.availableCents).toBe(scenario.initialBalanceCents - 18000);
    expect(settled.balanceCents).toBe(scenario.initialBalanceCents - 18000);
    expect(duplicate.balanceCents).toBe(settled.balanceCents);
    expect(duplicate.ledgerEntries.filter((entry) => entry.kind === "debit")).toHaveLength(1);
  });
});
