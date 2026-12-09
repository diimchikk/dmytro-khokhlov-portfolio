import { useEffect, useMemo, useState } from "react";
import type { Locale } from "../content/portfolio";
import { traceStories, type TraceStory } from "../content/interactiveStories";
import { useViewportPlayback } from "../lib/useViewportPlayback";

interface TracePlaybackDemoProps {
  storyId: TraceStory["id"];
  locale: Locale;
}

const copy = {
  en: {
    label: "Interactive system trace",
    scenarioLabel: "Trace scenarios",
    current: "Current event",
    state: "State at this step",
    controls: "Playback controls",
    play: "Play",
    pause: "Pause",
    next: "Next step",
    replay: "Replay",
    step: "Step",
    of: "of",
    status: { processing: "processing", accepted: "accepted", waiting: "waiting", ignored: "skipped" },
  },
  uk: {
    label: "Інтерактивна схема системи",
    scenarioLabel: "Сценарії потоку",
    current: "Поточна подія",
    state: "Стан на цьому кроці",
    controls: "Керування відтворенням",
    play: "Відтворити",
    pause: "Пауза",
    next: "Наступний крок",
    replay: "Повторити",
    step: "Крок",
    of: "з",
    status: { processing: "обробка", accepted: "прийнято", waiting: "очікування", ignored: "пропущено" },
  },
} as const;

export function TracePlaybackDemo({ storyId, locale }: TracePlaybackDemoProps) {
  const strings = copy[locale];
  const story = traceStories.find((item) => item.id === storyId)!;
  const [scenarioId, setScenarioId] = useState(story.scenarios[0].id);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const scenario = story.scenarios.find((item) => item.id === scenarioId) ?? story.scenarios[0];
  const { elementRef, takeManualControl } = useViewportPlayback<HTMLElement>({
    stepIndex,
    stepCount: scenario.steps.length,
    isPlaying,
    setIsPlaying,
  });
  const currentStep = scenario.steps[stepIndex];
  const visitedNodes = useMemo(
    () => new Set(scenario.steps.slice(0, stepIndex + 1).map((step) => step.nodeIndex)),
    [scenario.steps, stepIndex],
  );

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIndex >= scenario.steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStepIndex((current) => Math.min(current + 1, scenario.steps.length - 1)), 1450);
    return () => window.clearTimeout(timer);
  }, [isPlaying, scenario.steps.length, stepIndex]);

  const selectScenario = (id: string) => {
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
    if (stepIndex >= scenario.steps.length - 1) setStepIndex(0);
    setIsPlaying(true);
  };

  const nextStep = () => {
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
    <section
      ref={elementRef}
      className="trace-demo"
      aria-label={strings.label + ": " + story.title[locale]}
      data-testid="trace-demo"
      data-story={storyId}
      data-scenario={scenario.id}
    >
      <header className="trace-demo-header">
        <div>
          <p className="demo-overline"><span className="simulation-dot" />{strings.label}</p>
          <h3>{story.title[locale]}</h3>
          <p className="demo-description">{story.description[locale]}</p>
        </div>
        <span className="simulation-badge">{locale === "en" ? "TRACE" : "ПОТІК"}</span>
      </header>

      {story.scenarios.length > 1 && (
        <div className="trace-scenario-switcher" role="group" aria-label={strings.scenarioLabel}>
          {story.scenarios.map((option, index) => (
            <button
              className={"trace-scenario-button" + (option.id === scenario.id ? " is-active" : "")}
              type="button"
              aria-pressed={option.id === scenario.id}
              key={option.id}
              onClick={() => selectScenario(option.id)}
            >
              <span>0{index + 1}</span>{option.title[locale]}
            </button>
          ))}
        </div>
      )}

      <div className="trace-path-panel">
        <div className="trace-panel-heading">
          <span>{locale === "en" ? "PROCESS PATH" : "ШЛЯХ ОБРОБКИ"}</span>
          <span>{String(stepIndex + 1).padStart(2, "0")} / {String(scenario.steps.length).padStart(2, "0")}</span>
        </div>
        <ol className="trace-path" aria-label={locale === "en" ? "System processing path" : "Шлях обробки системи"}>
          {scenario.nodes.map((node, index) => {
            const isCurrent = currentStep.nodeIndex === index;
            const isVisited = visitedNodes.has(index);
            return (
              <li className={"trace-node" + (isCurrent ? " is-current" : "") + (isVisited ? " is-visited" : "")} aria-current={isCurrent ? "step" : undefined} key={index}>
                <span className="trace-node-mark" aria-hidden="true">{isVisited ? (isCurrent ? "●" : "✓") : "○"}</span>
                <span className="trace-node-name">{node[locale]}</span>
                {index < scenario.nodes.length - 1 && <span className="trace-node-link" aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
        <div className="trace-progress" aria-hidden="true"><span style={{ width: (((stepIndex + 1) / scenario.steps.length) * 100) + "%" }} /></div>
      </div>

      <div className="trace-current-event" role="status" aria-live="polite" data-testid="process-current-event" data-step-index={stepIndex}>
        <div className="trace-event-number">{String(stepIndex + 1).padStart(2, "0")}</div>
        <div className="trace-event-copy">
          <span>{strings.current}</span>
          <strong>{currentStep.label[locale]}</strong>
          <p>{currentStep.detail[locale]}</p>
        </div>
        <span className={"trace-status status-" + currentStep.status}>{strings.status[currentStep.status]}</span>
      </div>

      <section className="trace-state-panel" aria-label={strings.state}>
        <header className="trace-panel-heading">
          <h4>{strings.state}</h4>
          <span>{String(currentStep.facts.length).padStart(2, "0")}</span>
        </header>
        <dl className="trace-state-grid" data-testid="trace-state">
          {currentStep.facts.map((fact) => (
            <div className="trace-state-row" key={fact.label[locale]}>
              <dt>{fact.label[locale]}</dt>
              <dd>{fact.value[locale]}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="trace-demo-controls" aria-label={strings.controls}>
        <span className="step-count">{strings.step} <strong>{String(stepIndex + 1).padStart(2, "0")}</strong> {strings.of} {String(scenario.steps.length).padStart(2, "0")}</span>
        <div className="playback-buttons">
          <button className="demo-control demo-play" type="button" onClick={playOrPause} aria-label={isPlaying ? strings.pause : strings.play}>
            <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>{isPlaying ? strings.pause : strings.play}
          </button>
          <button className="demo-control" type="button" onClick={nextStep} disabled={stepIndex >= scenario.steps.length - 1} aria-label={strings.next}>
            {strings.next}<span aria-hidden="true">→</span>
          </button>
          <button className="demo-replay" type="button" onClick={replay} aria-label={strings.replay}>
            <span aria-hidden="true">↻</span>{strings.replay}
          </button>
        </div>
      </footer>
    </section>
  );
}
