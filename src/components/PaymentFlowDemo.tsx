import { useEffect, useMemo, useState } from "react";
import type { Locale } from "../content/portfolio";
import { useViewportPlayback } from "../lib/useViewportPlayback";
import {
  getScenarioSnapshot,
  paymentNodeLabels,
  paymentScenarios,
  type PaymentNodeId,
  type PaymentScenario,
  type PaymentScenarioId,
} from "../lib/paymentFlow";

interface PaymentFlowDemoProps {
  locale: Locale;
}

const flowOrder: PaymentNodeId[] = ["user", "provider", "adapter", "orchestrator", "ledger", "balance"];

const labels = {
  en: {
    simulation: "SIMULATION",
    pipeline: "PAYMENT PIPELINE",
    currentEvent: "Current event",
    events: "Event log",
    ledger: "Ledger entries",
    noLedger: "No ledger entry yet",
    balance: "User balance",
    available: "Available",
    reserved: "Reserved",
    controls: "Playback controls",
    play: "Play",
    pause: "Pause",
    next: "Next event",
    replay: "Replay",
    progress: "Step",
    of: "of",
    eventsLabel: "Payment event log",
    pathLabel: "Payment processing path",
    scenarioLabel: "Payment scenarios",
  },
  uk: {
    simulation: "СИМУЛЯЦІЯ",
    pipeline: "ПЛАТІЖНИЙ ПРОЦЕС",
    currentEvent: "Поточна подія",
    events: "Журнал подій",
    ledger: "Записи ledger",
    noLedger: "Записів ledger поки немає",
    balance: "Баланс користувача",
    available: "Доступно",
    reserved: "Зарезервовано",
    controls: "Керування відтворенням",
    play: "Відтворити",
    pause: "Пауза",
    next: "Наступна подія",
    replay: "Повторити",
    progress: "Крок",
    of: "з",
    eventsLabel: "Журнал платіжних подій",
    pathLabel: "Потік обробки платежу",
    scenarioLabel: "Платіжні сценарії",
  },
} as const;

function formatMoney(cents: number, locale: Locale): string {
  const formatted = new Intl.NumberFormat(locale === "uk" ? "uk-UA" : "en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(cents) / 100);
  return (cents < 0 ? "−" : "") + "USD " + formatted;
}

function getProgressPercent(scenario: PaymentScenario, stepIndex: number): number {
  return Math.round(((stepIndex + 1) / scenario.steps.length) * 100);
}

export function PaymentFlowDemo({ locale }: PaymentFlowDemoProps) {
  const copy = labels[locale];
  const [scenarioId, setScenarioId] = useState<PaymentScenarioId>("successful-deposit");
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const scenario = paymentScenarios.find((item) => item.id === scenarioId) ?? paymentScenarios[0];
  const { elementRef, takeManualControl } = useViewportPlayback<HTMLElement>({
    stepIndex,
    stepCount: scenario.steps.length,
    isPlaying,
    setIsPlaying,
  });
  const snapshot = useMemo(() => getScenarioSnapshot(scenario, stepIndex, locale), [scenario, stepIndex, locale]);
  const visitedNodes = new Set(snapshot.events.map((event) => event.node));
  const activePosition = flowOrder.indexOf(snapshot.currentNode);
  const currentSource = snapshot.currentStep.source?.[locale] ?? scenario.eventSource[locale];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => {
      setStepIndex((current) => Math.min(current + 1, scenario.steps.length - 1));
    }, 1350);
    return () => window.clearTimeout(timer);
  }, [isPlaying, scenario.steps.length, stepIndex]);

  useEffect(() => {
    if (stepIndex >= scenario.steps.length - 1) setIsPlaying(false);
  }, [scenario.steps.length, stepIndex]);

  const selectScenario = (id: PaymentScenarioId) => {
    takeManualControl();
    setIsPlaying(false);
    setScenarioId(id);
    setStepIndex(0);
  };

  const playOrPause = () => {
    takeManualControl();
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (snapshot.isComplete) setStepIndex(0);
    setIsPlaying(true);
  };

  const nextEvent = () => {
    takeManualControl();
    setIsPlaying(false);
    setStepIndex((current) => Math.min(current + 1, scenario.steps.length - 1));
  };

  const replay = () => {
    takeManualControl();
    setIsPlaying(false);
    setStepIndex(0);
    setIsPlaying(true);
  };

  return (
    <section ref={elementRef} className="payment-demo" aria-label={copy.simulation} data-testid="payment-demo">
      <header className="payment-demo-header">
        <div>
          <p className="demo-overline"><span className="simulation-dot" />{copy.simulation}</p>
          <h3>{scenario.title[locale]}</h3>
          <p className="demo-description">{scenario.description[locale]}</p>
        </div>
        <span className="simulation-badge">{copy.simulation}</span>
      </header>

      <div className="scenario-switcher" role="group" aria-label={copy.scenarioLabel}>
        {paymentScenarios.map((item, index) => (
          <button
            type="button"
            className={"scenario-button" + (item.id === scenarioId ? " is-active" : "")}
            aria-pressed={item.id === scenarioId}
            data-scenario={item.id}
            key={item.id}
            onClick={() => selectScenario(item.id)}
          >
            <span className="scenario-index">0{index + 1}</span>
            <span>{item.title[locale]}</span>
          </button>
        ))}
      </div>

      <div className="flow-map-wrap">
        <div className="flow-map-heading">
          <span>{copy.pipeline}</span>
          <span className="provider-indicator">{scenario.eventSource[locale]}</span>
        </div>
        <ol className="flow-architecture" aria-label={copy.pathLabel}>
          {flowOrder.map((node, index) => {
            const isCurrent = node === snapshot.currentNode;
            const isVisited = visitedNodes.has(node);
            const label = paymentNodeLabels[node][locale];
            const nodeName = node === "provider" ? scenario.eventSource[locale] : label;
            return (
              <li className={"flow-node" + (isCurrent ? " is-current" : "") + (isVisited ? " is-visited" : "")} data-flow-node={node} aria-current={isCurrent ? "step" : undefined} key={node}>
                <span className="flow-node-number">0{index + 1}</span>
                <span className="flow-node-mark" aria-hidden="true">{isCurrent ? "●" : isVisited ? "✓" : "○"}</span>
                <span className="flow-node-name">{nodeName}</span>
                {index < flowOrder.length - 1 && <span className={"flow-connector" + (activePosition > index ? " is-complete" : "")} aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
        <div className="flow-progress" aria-label={copy.progress + " " + (snapshot.currentStepIndex + 1) + " " + copy.of + " " + snapshot.totalSteps}>
          <span style={{ width: getProgressPercent(scenario, snapshot.currentStepIndex) + "%" }} />
        </div>
      </div>

      <div className="current-event" role="status" aria-live="polite" data-testid="current-event" data-step-index={snapshot.currentStepIndex}>
        <div className="current-event-marker" aria-hidden="true">{String(snapshot.currentStepIndex + 1).padStart(2, "0")}</div>
        <div className="current-event-copy">
          <span>{copy.currentEvent} · {currentSource}</span>
          <strong>{snapshot.currentStep.label[locale]}</strong>
          <p>{snapshot.currentStep.detail[locale]}</p>
        </div>
        <span className={"event-status status-" + snapshot.currentStep.status}>{snapshot.currentStep.status}</span>
      </div>

      <div className="payment-demo-panels">
        <section className="demo-event-panel" aria-label={copy.eventsLabel}>
          <header className="demo-panel-heading">
            <h4>{copy.events}</h4>
            <span>{String(snapshot.events.length).padStart(2, "0")}</span>
          </header>
          <ol className="event-log" data-testid="event-log">
            {snapshot.events.map((event, index) => (
              <li className={"event-log-row" + (index === snapshot.currentStepIndex ? " is-current" : "")} data-event-id={event.id} key={event.id}>
                <span className="event-log-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="event-log-copy">
                  <strong>{event.localizedLabel}</strong>
                  <small>{event.localizedDetail}</small>
                </span>
                <span className={"event-log-status status-" + event.status} aria-label={event.status}>{event.status === "posted" ? "✓" : event.status === "ignored" ? "↺" : "·"}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="demo-side-panels">
          <section className="balance-panel" aria-label={copy.balance}>
            <div className="balance-panel-top">
              <span>{copy.balance}</span>
              <span className="balance-mark" aria-hidden="true">USD</span>
            </div>
            <strong className="balance-amount" data-testid="balance">{formatMoney(snapshot.balanceCents, locale)}</strong>
            <div className="balance-breakdown">
              <span>{copy.available}<strong data-testid="available-balance">{formatMoney(snapshot.availableCents, locale)}</strong></span>
              <span>{copy.reserved}<strong data-testid="reserved-balance">{formatMoney(snapshot.reservedCents, locale)}</strong></span>
            </div>
          </section>

          <section className="ledger-panel" aria-label={copy.ledger}>
            <header className="demo-panel-heading">
              <h4>{copy.ledger}</h4>
              <span>{String(snapshot.ledgerEntries.length).padStart(2, "0")}</span>
            </header>
            {snapshot.ledgerEntries.length > 0 ? (
              <ol className="ledger-list" data-testid="ledger-entries">
                {snapshot.ledgerEntries.map((entry) => (
                  <li className="ledger-entry" data-ledger-kind={entry.kind} key={entry.id}>
                    <span className={"ledger-entry-mark kind-" + entry.kind} aria-hidden="true">{entry.kind === "credit" ? "+" : entry.kind === "debit" ? "−" : "↗"}</span>
                    <span className="ledger-entry-copy"><strong>{entry.label}</strong><small>{entry.kind}</small></span>
                    <strong className="ledger-entry-amount">{entry.kind === "debit" ? "−" : entry.kind === "credit" ? "+" : ""}{formatMoney(entry.amountCents, locale)}</strong>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="ledger-empty" data-testid="ledger-empty">{copy.noLedger}</p>
            )}
          </section>
        </div>
      </div>

      <footer className="payment-demo-controls" aria-label={copy.controls}>
        <span className="step-count">{copy.progress} <strong>{String(snapshot.currentStepIndex + 1).padStart(2, "0")}</strong> {copy.of} {String(snapshot.totalSteps).padStart(2, "0")}</span>
        <div className="playback-buttons">
          <button className="demo-control demo-play" type="button" onClick={playOrPause} aria-label={isPlaying ? copy.pause : copy.play}>
            <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>{isPlaying ? copy.pause : copy.play}
          </button>
          <button className="demo-control" type="button" onClick={nextEvent} disabled={snapshot.isComplete} aria-label={copy.next}>
            {copy.next}<span aria-hidden="true">→</span>
          </button>
          <button className="demo-replay" type="button" onClick={replay} aria-label={copy.replay}>
            <span aria-hidden="true">↻</span>{copy.replay}
          </button>
        </div>
      </footer>
    </section>
  );
}
