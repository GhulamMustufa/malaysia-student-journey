"use client";

import { useMemo, useState } from "react";
import { ui, type Locale } from "@/lib/content";
import { checklist, timelineSteps } from "@/lib/content-more";

interface ChecklistProps {
  lang: Locale;
  checked: string[];
  onToggle: (id: string) => void;
  onReset: () => void;
}

export function Checklist({ lang, checked, onToggle, onReset }: ChecklistProps) {
  const pct = Math.round((checked.length / checklist.length) * 100);
  return (
    <section id="checklist" className="section panel-section" aria-labelledby="checklist-title">
      <details className="panel" name="msj-panels">
        <summary className="panel-summary">
          <span>
            <h2 id="checklist-title">{ui.checklistTitle[lang]}</h2>
            <small>{checked.length}/{checklist.length} {ui.documentsReady[lang]}</small>
          </span>
          <span className="panel-plus" aria-hidden="true">+</span>
        </summary>
        <div className="panel-body">

      <div className="progress-row">
        <span>
          {checked.length} {ui.of[lang]} {checklist.length} {ui.documentsReady[lang]}
        </span>
        <button type="button" className="text-btn" onClick={onReset}>
          {ui.reset[lang]}
        </button>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={ui.checklistTitle[lang]}
      >
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <ul className="checklist">
        {checklist.map((item) => {
          const done = checked.includes(item.id);
          return (
            <li key={item.id}>
              <label className={`check-item${done ? " done" : ""}`}>
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() => onToggle(item.id)}
                />
                <span className="check-box" aria-hidden="true">
                  {done ? "✓" : ""}
                </span>
                <span className="check-text">
                  <span className="check-group">{item.group[lang]}</span>
                  <span className="check-label">{item.label[lang]}</span>
                  <span className="check-hint">{item.hint[lang]}</span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
        </div>
      </details>
    </section>
  );
}

const DATE_LOCALES: Record<Locale, string> = {
  en: "en-GB",
  ur: "ur-PK",
  roman: "en-GB",
};

export function Timeline({ lang }: { lang: Locale }) {
  const [intake, setIntake] = useState("2027-09-01");

  const rows = useMemo(() => {
    const base = new Date(`${intake}T00:00:00`);
    if (Number.isNaN(base.getTime())) return [];
    const fmt = new Intl.DateTimeFormat(DATE_LOCALES[lang], {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
    return timelineSteps.map((step) => {
      const d = new Date(base);
      d.setDate(d.getDate() + step.offsetDays);
      return { ...step, dateLabel: fmt.format(d) };
    });
  }, [intake, lang]);

  return (
    <section id="timeline" className="section panel-section" aria-labelledby="timeline-title">
      <details className="panel" name="msj-panels">
        <summary className="panel-summary">
          <span>
            <h2 id="timeline-title">{ui.timelineTitle[lang]}</h2>
            <small>{ui.timelineSub[lang]}</small>
          </span>
          <span className="panel-plus" aria-hidden="true">+</span>
        </summary>
        <div className="panel-body">
      <div className="timeline-card">
        <label className="date-label" htmlFor="intake-date">
          {ui.intakeDate[lang]}
        </label>
        <input
          id="intake-date"
          className="date-input"
          type="date"
          value={intake}
          onChange={(e) => setIntake(e.target.value)}
        />
        <ol className="timeline-list">
          {rows.map((row) => (
            <li key={row.id} className="timeline-item">
              <span className="timeline-date">{row.dateLabel}</span>
              <span className="timeline-body">
                <strong>{row.label[lang]}</strong>
                <span>{row.detail[lang]}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="note">{ui.timelineNote[lang]}</p>
      </div>
        </div>
      </details>
    </section>
  );
}
