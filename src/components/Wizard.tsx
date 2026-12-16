"use client";

import { useState } from "react";
import { ui, type Locale } from "@/lib/content";
import { wizardQuestions, wizardResults } from "@/lib/content-more";

interface Props {
  lang: Locale;
  onGoToStage: (stageId: string) => void;
}

export default function Wizard({ lang, onGoToStage }: Props) {
  const [qIndex, setQIndex] = useState(0);
  const [history, setHistory] = useState<number[]>([]);
  const [resultKey, setResultKey] = useState<string | null>(null);

  const question = wizardQuestions[qIndex];
  const result = resultKey ? wizardResults[resultKey] : null;

  function choose(next?: number, resultId?: string) {
    if (resultId) {
      setResultKey(resultId);
      return;
    }
    if (typeof next === "number") {
      setHistory((h) => [...h, qIndex]);
      setQIndex(next);
    }
  }

  function back() {
    if (resultKey) {
      setResultKey(null);
      return;
    }
    const prev = history[history.length - 1];
    if (typeof prev === "number") {
      setHistory((h) => h.slice(0, -1));
      setQIndex(prev);
    }
  }

  function restart() {
    setQIndex(0);
    setHistory([]);
    setResultKey(null);
  }

  return (
    <section id="wizard" className="section section-alt" aria-labelledby="wizard-title">
      <div className="section-head">
        <h2 id="wizard-title">{ui.wizardTitle[lang]}</h2>
        <p>{ui.wizardSub[lang]}</p>
      </div>

      <div className="wizard-card">
        {result ? (
          <div aria-live="polite">
            <p className="eyebrow">{ui.yourNextStep[lang]}</p>
            <h3>{result.title[lang]}</h3>
            <p className="detail-text">{result.body[lang]}</p>
            <div className="detail-actions">
              <button type="button" className="btn btn-gold" onClick={() => onGoToStage(result.stageId)}>
                {ui.goToStage[lang]}
              </button>
              <button type="button" className="btn btn-ghost" onClick={restart}>
                {ui.restart[lang]}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="eyebrow">
              {ui.question[lang]} {history.length + 1}
            </p>
            <h3>{question.text[lang]}</h3>
            <div className="wizard-options">
              {question.options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="wizard-option"
                  onClick={() => choose(option.next, option.result)}
                >
                  {option.label[lang]}
                </button>
              ))}
            </div>
            {history.length > 0 ? (
              <button type="button" className="btn btn-ghost" onClick={back}>
                ← {ui.back[lang]}
              </button>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
