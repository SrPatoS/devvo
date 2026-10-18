import { Check, Code2, LockKeyhole, Play } from "lucide-react";
import { Link } from "@tanstack/react-router";

function PathMarker({ state }) {
  if (state === "complete") return <Check size={20} strokeWidth={3} />;
  if (state === "current") return <Play size={19} fill="currentColor" />;
  if (state === "locked") return <LockKeyhole size={18} />;
  return <span className="devvo-path__dot" />;
}

export function DevvoBrand({ to = "/", className = "" }) {
  return (
    <Link className={"brand devvo-brand" + (className ? " " + className : "")} to={to} aria-label="Devvo, página inicial">
      <img src="/icon.png" alt="" />
      <span className="brand-word">Devvo</span>
    </Link>
  );
}

export function StatusSignal({ tone = "complete", label, detail, className = "" }) {
  return (
    <div className={"devvo-signal is-" + tone + (className ? " " + className : "")}>
      <span className="devvo-signal__mark" aria-hidden="true">
        <Check size={15} strokeWidth={3} />
      </span>
      <span className="devvo-signal__copy">
        <strong>{label}</strong>
        {detail && <small>{detail}</small>}
      </span>
    </div>
  );
}

export function ProgressPath({
  units,
  compact = false,
  interactive = false,
  onSelect,
  ariaLabel = "Trilha de aprendizado",
  className = "",
}) {
  return (
    <ol
      className={"devvo-path" + (compact ? " is-compact" : "") + (className ? " " + className : "")}
      aria-label={ariaLabel}
    >
      {units.map((unit) => {
        const isClickable = interactive && unit.state !== "locked";
        const marker = (
          <span className="devvo-path__marker" aria-hidden="true">
            <PathMarker state={unit.state} />
          </span>
        );

        return (
          <li
            className={"devvo-path__unit is-" + unit.state + (isClickable ? " is-clickable" : "")}
            key={unit.id ?? unit.number}
            style={unit.color ? { "--devvo-path-unit-color": unit.color } : undefined}
            onClick={isClickable ? () => onSelect?.(unit.id) : undefined}
          >
            {isClickable ? (
              <button
                className="devvo-path__marker-button"
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onSelect?.(unit.id);
                }}
                aria-label={unit.title}
              >
                {marker}
              </button>
            ) : (
              marker
            )}
            <span className="devvo-path__copy">
              {unit.meta && <small>{unit.meta}</small>}
              <strong>{unit.title}</strong>
              {unit.detail && <em>{unit.detail}</em>}
            </span>
            {unit.state === "current" && interactive && (
              <span className="devvo-path__callout">COMEÇAR</span>
            )}
            {unit.state === "complete" && interactive && (
              <span className="devvo-path__status">Concluída</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function LessonPanel({ kicker, meta, title, description, children, className = "" }) {
  return (
    <article className={"devvo-lesson-panel" + (className ? " " + className : "")}>
      <header className="devvo-lesson-panel__header">
        <span>{kicker}</span>
        {meta && <b>{meta}</b>}
      </header>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {children}
    </article>
  );
}

export function FeedbackRow({ letter, children, state = "idle" }) {
  return (
    <div className={"devvo-feedback-row is-" + state}>
      <span className="devvo-feedback-row__letter">{letter}</span>
      <strong>{children}</strong>
      {state === "correct" && <Check size={16} strokeWidth={3} />}
    </div>
  );
}
