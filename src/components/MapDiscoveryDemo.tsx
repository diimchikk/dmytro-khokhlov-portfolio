import { useEffect, useState } from "react";
import type { Locale } from "../content/portfolio";
import { useViewportPlayback } from "../lib/useViewportPlayback";

const copy = {
  en: {
    label: "Interactive map trace",
    title: "From city view to profile",
    description: "A compact index becomes a focused place to act.",
    sample: "SAMPLE MAP DATA",
    path: "DISCOVERY PATH",
    current: "Current event",
    state: "Map state",
    controls: "Playback controls",
    play: "Play",
    pause: "Pause",
    next: "Next step",
    replay: "Replay",
    step: "Step",
    of: "of",
    cluster: "Select cluster",
    marker: "Open profile preview",
    profile: "Local guide",
    specialty: "Food · walking tours · local tips",
    contact: "View profile",
    nodes: ["Map index", "Markers", "Clusters", "Bounds", "Profile"],
    facts: [
      [{ label: "DATA SOURCE", value: "Compact metadata files" }, { label: "REFRESH", value: "Every 5 minutes" }],
      [{ label: "COORDINATES", value: "Profile locations" }, { label: "MAP", value: "Markers placed" }],
      [{ label: "GROUPING", value: "Nearby markers" }, { label: "ALGORITHM", value: "Supercluster · radius 80" }],
      [{ label: "ZOOM", value: "18" }, { label: "VIEWPORT", value: "Fit selected cluster bounds" }],
      [{ label: "ZOOM", value: "16" }, { label: "RESULT", value: "Focused profile preview" }],
    ],
    events: [
      ["Map metadata loaded", "Profile and marker datasets are fetched from compact map data files."],
      ["Location markers placed", "Coordinates are rendered as individual markers on the current map view."],
      ["Nearby markers clustered", "The clusterer groups close markers while the map is zoomed out."],
      ["Cluster bounds fitted", "Selecting a cluster raises zoom to 18 and fits its bounds."],
      ["Profile preview opened", "Selecting a marker centers the map at zoom 16 and opens its profile preview."],
    ],
    status: "active",
  },
  uk: {
    label: "Інтерактивна схема карти",
    title: "Від огляду міста до профілю",
    description: "Компактний індекс перетворюється на точку взаємодії.",
    sample: "ТЕСТОВІ ДАНІ КАРТИ",
    path: "ШЛЯХ ПОШУКУ",
    current: "Поточна подія",
    state: "Стан карти",
    controls: "Керування відтворенням",
    play: "Відтворити",
    pause: "Пауза",
    next: "Наступний крок",
    replay: "Повторити",
    step: "Крок",
    of: "з",
    cluster: "Вибрати кластер",
    marker: "Відкрити профіль",
    profile: "Місцевий гід",
    specialty: "Їжа · прогулянки · локальні поради",
    contact: "Переглянути профіль",
    nodes: ["Індекс карти", "Маркери", "Кластери", "Межі", "Профіль"],
    facts: [
      [{ label: "ДЖЕРЕЛО ДАНИХ", value: "Компактні файли метаданих" }, { label: "ОНОВЛЕННЯ", value: "Кожні 5 хвилин" }],
      [{ label: "КООРДИНАТИ", value: "Локації профілів" }, { label: "КАРТА", value: "Маркери розміщено" }],
      [{ label: "ГРУПУВАННЯ", value: "Близькі маркери" }, { label: "АЛГОРИТМ", value: "Supercluster · радіус 80" }],
      [{ label: "МАСШТАБ", value: "18" }, { label: "ВИД", value: "Межі кластера в кадрі" }],
      [{ label: "МАСШТАБ", value: "16" }, { label: "РЕЗУЛЬТАТ", value: "Попередній перегляд профілю" }],
    ],
    events: [
      ["Метадані карти завантажено", "Стислі набори профілів і маркерів отримано з файлів карти."],
      ["Маркери розташовано", "Координати показано окремими маркерами в поточному вікні карти."],
      ["Близькі маркери згруповано", "Кластеризатор об’єднує близькі маркери на віддаленому масштабі."],
      ["Межі кластера в кадрі", "Після вибору кластера масштаб змінюється до 18, а карта підлаштовується під його межі."],
      ["Попередній перегляд відкрито", "Вибір маркера центрує карту на масштабі 16 та відкриває профіль."],
    ],
    status: "активно",
  },
} as const;

const locationDots = [
  { x: 16, y: 29 }, { x: 24, y: 60 }, { x: 33, y: 41 }, { x: 42, y: 70 },
  { x: 48, y: 25 }, { x: 58, y: 49 }, { x: 65, y: 31 }, { x: 76, y: 58 },
  { x: 84, y: 34 }, { x: 91, y: 73 }, { x: 29, y: 83 }, { x: 71, y: 82 },
];

export function MapDiscoveryDemo({ locale }: { locale: Locale }) {
  const strings = copy[locale];
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const { elementRef, takeManualControl } = useViewportPlayback<HTMLElement>({
    stepIndex,
    stepCount: strings.events.length,
    isPlaying,
    setIsPlaying,
  });
  const currentEvent = strings.events[stepIndex];
  const currentFacts = strings.facts[stepIndex];

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIndex >= strings.events.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStepIndex((current) => Math.min(current + 1, strings.events.length - 1)), 1550);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIndex, strings.events.length]);

  const goToStep = (nextIndex: number) => {
    takeManualControl();
    setIsPlaying(false);
    setStepIndex(Math.max(0, Math.min(nextIndex, strings.events.length - 1)));
  };

  const playOrPause = () => {
    takeManualControl();
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (stepIndex >= strings.events.length - 1) setStepIndex(0);
    setIsPlaying(true);
  };

  const nextStep = () => goToStep(stepIndex + 1);
  const replay = () => {
    takeManualControl();
    setIsPlaying(false);
    setStepIndex(0);
    setIsPlaying(true);
  };

  return (
    <section ref={elementRef} className="map-demo" aria-label={strings.label + ": " + strings.title} data-testid="map-demo">
      <header className="trace-demo-header">
        <div>
          <p className="demo-overline"><span className="simulation-dot" />{strings.label}</p>
          <h3>{strings.title}</h3>
          <p className="demo-description">{strings.description}</p>
        </div>
        <span className="simulation-badge">{strings.sample}</span>
      </header>

      <div className={"map-scene map-stage-" + stepIndex} data-testid="map-scene">
        <svg className="map-roads" viewBox="0 0 640 330" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-30 70 C 110 110 180 5 300 55 S 490 142 680 85" />
          <path d="M-25 210 C 130 155 190 265 330 208 S 520 156 675 230" />
          <path d="M100 -20 C 155 75 78 145 148 350" />
          <path d="M285 -20 C 345 64 246 175 320 350" />
          <path d="M495 -20 C 424 70 568 168 493 350" />
          <path d="M-20 142 C 160 184 338 114 670 166" />
        </svg>
        <div className="map-region-outline" aria-hidden="true" />
        {locationDots.map((dot, index) => (
          <span
            className={"map-pin" + (stepIndex >= 2 ? " is-clustered" : "") + (stepIndex === 4 && index === 5 ? " is-selected" : "")}
            key={index}
            style={{ left: dot.x + "%", top: dot.y + "%" }}
            aria-hidden="true"
          />
        ))}
        <button className={"map-cluster cluster-one" + (stepIndex === 3 ? " is-focused" : "")} type="button" onClick={() => goToStep(3)} aria-label={strings.cluster}>
          <span>5</span>
        </button>
        <button className="map-cluster cluster-two" type="button" onClick={() => goToStep(2)} aria-label={strings.cluster}>
          <span>4</span>
        </button>
        <button className="map-cluster cluster-three" type="button" onClick={() => goToStep(2)} aria-label={strings.cluster}>
          <span>3</span>
        </button>
        {stepIndex === 4 && (
          <div className="map-profile-preview" data-testid="map-profile-preview">
            <span className="map-profile-avatar" aria-hidden="true">{locale === "en" ? "LG" : "ГІ"}</span>
            <span className="map-profile-copy"><strong>{strings.profile}</strong><small>{strings.specialty}</small></span>
            <span className="map-profile-action">{strings.contact} ↗</span>
          </div>
        )}
        <div className="map-zoom-indicator">{stepIndex >= 4 ? "16" : stepIndex === 3 ? "18" : "12"}×</div>
        {stepIndex === 3 && <div className="map-bounds-label">{locale === "en" ? "CLUSTER BOUNDS" : "МЕЖІ КЛАСТЕРА"}</div>}
        {stepIndex === 3 && <button className="map-marker-action" type="button" onClick={() => goToStep(4)} aria-label={strings.marker}>↗</button>}
      </div>

      <div className="map-path-wrap">
        <div className="trace-panel-heading">
          <span>{strings.path}</span>
          <span>{String(stepIndex + 1).padStart(2, "0")} / {String(strings.events.length).padStart(2, "0")}</span>
        </div>
        <ol className="map-path" aria-label={strings.path}>
          {strings.nodes.map((node, index) => (
            <li className={"map-path-step" + (stepIndex === index ? " is-current" : "") + (stepIndex > index ? " is-visited" : "")} aria-current={stepIndex === index ? "step" : undefined} key={node}>
              <span className="map-path-mark" aria-hidden="true">{stepIndex > index ? "✓" : String(index + 1).padStart(2, "0")}</span>
              <span>{node}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="trace-current-event" role="status" aria-live="polite" data-testid="map-current-event" data-step-index={stepIndex}>
        <div className="trace-event-number">{String(stepIndex + 1).padStart(2, "0")}</div>
        <div className="trace-event-copy">
          <span>{strings.current}</span>
          <strong>{currentEvent[0]}</strong>
          <p>{currentEvent[1]}</p>
        </div>
        <span className="trace-status status-accepted">{strings.status}</span>
      </div>

      <section className="trace-state-panel" aria-label={strings.state}>
        <header className="trace-panel-heading"><h4>{strings.state}</h4><span>02</span></header>
        <dl className="trace-state-grid" data-testid="map-state">
          {currentFacts.map((fact) => (
            <div className="trace-state-row" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="trace-demo-controls" aria-label={strings.controls}>
        <span className="step-count">{strings.step} <strong>{String(stepIndex + 1).padStart(2, "0")}</strong> {strings.of} {String(strings.events.length).padStart(2, "0")}</span>
        <div className="playback-buttons">
          <button className="demo-control demo-play" type="button" onClick={playOrPause} aria-label={isPlaying ? strings.pause : strings.play}>
            <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>{isPlaying ? strings.pause : strings.play}
          </button>
          <button className="demo-control" type="button" onClick={nextStep} disabled={stepIndex >= strings.events.length - 1} aria-label={strings.next}>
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
