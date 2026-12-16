"use client";

import { officialLinks, stages, ui, type Locale } from "@/lib/content";

interface Props {
  lang: Locale;
  selected: string;
  onSelect: (id: string) => void;
  completed: string[];
  onToggleComplete: (id: string) => void;
}

export default function Journey({ lang, selected, onSelect, completed, onToggleComplete }: Props) {
  const stage = stages.find((s) => s.id === selected) ?? stages[0];
  const link = officialLinks.find((l) => l.id === stage.linkId);
  const pct = Math.round((completed.length / stages.length) * 100);

  return (
    <section id="journey" className="section" aria-labelledby="journey-title">
      <div className="section-head">
        <h2 id="journey-title">{ui.journeyTitle[lang]}</h2>
        <p>{ui.journeySub[lang]}</p>
      </div>

      <div className="progress-row">
        <span>
          {ui.progress[lang]}: {completed.length} {ui.of[lang]} {stages.length}
        </span>
        <span aria-hidden="true">{pct}%</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={ui.progress[lang]}
      >
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <ol className="stage-grid">
        {stages.map((s, i) => {
          const done = completed.includes(s.id);
          const active = s.id === stage.id;
          return (
            <li key={s.id}>
              <button
                type="button"
                className={`stage-card${active ? " active" : ""}${done ? " done" : ""}`}
                aria-pressed={active}
                aria-label={`${ui.step[lang]} ${i + 1}: ${s.title[lang]}${done ? ` — ${ui.completed[lang]}` : ""}`}
                onClick={() => onSelect(s.id)}
              >
                <span className="stage-num" aria-hidden="true">
                  {done ? "✓" : i + 1}
                </span>
                <span className="stage-name">{s.title[lang]}</span>
                <span className="stage-short">{s.short[lang]}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <article className="stage-detail" key={stage.id} aria-live="polite">
        <h3>
          {ui.step[lang]} {stages.indexOf(stage) + 1} · {stage.title[lang]}
        </h3>
        <p className="detail-text">{stage.detail[lang]}</p>
        <ul className="task-list">
          {stage.tasks[lang].map((task) => (
            <li key={task}>{task}</li>
          ))}
        </ul>
        <p className="mistake">
          <strong>{ui.commonMistake[lang]}:</strong> {stage.mistake[lang]}
        </p>
        <div className="detail-actions">
          <button
            type="button"
            className={`btn ${completed.includes(stage.id) ? "btn-ghost" : "btn-gold"}`}
            aria-pressed={completed.includes(stage.id)}
            onClick={() => onToggleComplete(stage.id)}
          >
            {completed.includes(stage.id) ? `✓ ${ui.completed[lang]}` : ui.markComplete[lang]}
          </button>
          {link ? (
            <a className="btn btn-ghost" href={link.href} target="_blank" rel="noopener noreferrer">
              {ui.officialSource[lang]}: {link.title[lang]} ↗
            </a>
          ) : null}
        </div>
      </article>
    </section>
  );
}
