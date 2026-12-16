"use client";

import { officialLinks, ui, type Locale } from "@/lib/content";
import { faqs, infoCards, lifeCards, quiz } from "@/lib/content-more";

interface QuizProps {
  lang: Locale;
  answers: Record<string, number>;
  best: number;
  onAnswer: (id: string, index: number) => void;
  onReset: () => void;
}

export function Quiz({ lang, answers, best, onAnswer, onReset }: QuizProps) {
  const score = quiz.reduce(
    (sum, q) => sum + (answers[q.id] === q.answer ? 1 : 0),
    0,
  );
  const answered = Object.keys(answers).length;

  return (
    <section id="quiz" className="section panel-section" aria-labelledby="quiz-title">
      <details className="panel">
        <summary className="panel-summary">
          <span>
            <h2 id="quiz-title">{ui.quizTitle[lang]}</h2>
            <small>{ui.score[lang]}: {score}/{quiz.length} · {ui.best[lang]}: {best}/{quiz.length}</small>
          </span>
          <span className="panel-plus" aria-hidden="true">+</span>
        </summary>
        <div className="panel-body">

      <div className="progress-row">
        <span>
          {ui.score[lang]}: {score}/{quiz.length} · {ui.best[lang]}: {best}/{quiz.length}
          {answered > 0 ? ` · ${answered}/${quiz.length}` : ""}
        </span>
        <button type="button" className="text-btn" onClick={onReset}>
          {ui.reset[lang]}
        </button>
      </div>

      <div className="quiz-list">
        {quiz.map((q, qi) => {
          const chosen = answers[q.id];
          const hasAnswered = typeof chosen === "number";
          return (
            <fieldset key={q.id} className="quiz-card">
              <legend>
                {qi + 1}. {q.question[lang]}
              </legend>
              <div className="quiz-options">
                {q.options[lang].map((option, oi) => {
                  const isChosen = chosen === oi;
                  const isRight = q.answer === oi;
                  const cls = hasAnswered
                    ? isRight
                      ? "quiz-option right"
                      : isChosen
                        ? "quiz-option wrong"
                        : "quiz-option"
                    : "quiz-option";
                  return (
                    <button
                      key={option}
                      type="button"
                      className={cls}
                      aria-pressed={isChosen}
                      onClick={() => onAnswer(q.id, oi)}
                    >
                      {option}
                      {hasAnswered && isRight ? " ✓" : ""}
                      {hasAnswered && isChosen && !isRight ? " ✕" : ""}
                    </button>
                  );
                })}
              </div>
              {hasAnswered ? (
                <p className="quiz-explain" aria-live="polite">
                  <strong>{chosen === q.answer ? ui.correct[lang] : ui.notQuite[lang]}</strong>{" "}
                  {q.explanation[lang]}
                </p>
              ) : null}
            </fieldset>
          );
        })}
      </div>
        </div>
      </details>
    </section>
  );
}

export function InfoFaqLinks({ lang }: { lang: Locale }) {
  return (
    <>
      <section className="section panel-section" aria-labelledby="good-title">
        <details className="panel">
          <summary className="panel-summary"><span><h2 id="good-title">{ui.goodTitle[lang]}</h2><small>{ui.goodSub[lang]}</small></span><span className="panel-plus" aria-hidden="true">+</span></summary>
          <div className="panel-body">
        <div className="card-grid">
          {infoCards.map((card) => {
            const link = officialLinks.find((l) => l.id === card.linkId);
            return (
              <article key={card.id} className="info-card">
                <h3>{card.title[lang]}</h3>
                <p>{card.body[lang]}</p>
                {link ? (
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {ui.officialSource[lang]}: {link.title[lang]} ↗
                  </a>
                ) : null}
              </article>
            );
          })}
        </div>
          </div>
        </details>
      </section>

      <section id="life" className="section panel-section" aria-labelledby="life-title">
        <details className="panel">
          <summary className="panel-summary"><span><h2 id="life-title">{ui.lifeTitle[lang]}</h2><small>{ui.lifeSub[lang]}</small></span><span className="panel-plus" aria-hidden="true">+</span></summary>
          <div className="panel-body">
        <div className="life-grid">
          {lifeCards.map((card) => (
            <details key={card.id} className="life-card">
              <summary>
                <span>{card.title[lang]}</span>
                <small>{card.summary[lang]}</small>
              </summary>
              <ul>
                {card.points[lang].map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
          </div>
        </details>
      </section>

      <section id="faq" className="section panel-section" aria-labelledby="faq-title">
        <details className="panel">
          <summary className="panel-summary"><span><h2 id="faq-title">{ui.faqTitle[lang]}</h2></span><span className="panel-plus" aria-hidden="true">+</span></summary>
          <div className="panel-body">
        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.id} className="faq-item">
              <summary>{item.q[lang]}</summary>
              <p>{item.a[lang]}</p>
            </details>
          ))}
        </div>
          </div>
        </details>
      </section>

      <section className="section panel-section" aria-labelledby="links-title">
        <details className="panel">
          <summary className="panel-summary"><span><h2 id="links-title">{ui.linksTitle[lang]}</h2><small>{ui.linksSub[lang]}</small></span><span className="panel-plus" aria-hidden="true">+</span></summary>
          <div className="panel-body">
        <ul className="link-grid">
          {officialLinks.map((link) => (
            <li key={link.id}>
              <a className="link-card" href={link.href} target="_blank" rel="noopener noreferrer">
                <span className="link-title">
                  {link.title[lang]} <span aria-hidden="true">↗</span>
                </span>
                <span className="link-desc">{link.desc[lang]}</span>
                <span className="link-domain">{new URL(link.href).hostname}</span>
              </a>
            </li>
          ))}
        </ul>
          </div>
        </details>
      </section>
    </>
  );
}
