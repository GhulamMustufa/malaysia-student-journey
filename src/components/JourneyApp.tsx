"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Journey from "./Journey";
import Wizard from "./Wizard";
import Universities from "./Universities";
import { Checklist, Timeline } from "./ChecklistTimeline";
import { InfoFaqLinks, Quiz } from "./QuizInfo";
import { LOCALES, SITE_URL, stages, ui, type Locale } from "@/lib/content";
import { quiz } from "@/lib/content-more";

const STORAGE_KEY = "malaysia-student-journey:v1";

interface SavedState {
  lang: Locale;
  theme: "light" | "dark";
  completed: string[];
  checklist: string[];
  quizAnswers: Record<string, number>;
  bestScore: number;
}

const DEFAULT_STATE: SavedState = {
  lang: "en",
  theme: "light",
  completed: [],
  checklist: [],
  quizAnswers: {},
  bestScore: 0,
};

function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "ur" || value === "roman";
}

function parseSaved(raw: string | null): SavedState {
  if (!raw) return DEFAULT_STATE;
  try {
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    return {
      lang: isLocale(parsed.lang) ? parsed.lang : "en",
      theme: "light", /* Default is always light on load; dark is a per-visit toggle. */
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      checklist: Array.isArray(parsed.checklist) ? parsed.checklist : [],
      quizAnswers:
        parsed.quizAnswers && typeof parsed.quizAnswers === "object"
          ? parsed.quizAnswers
          : {},
      bestScore: typeof parsed.bestScore === "number" ? parsed.bestScore : 0,
    };
  } catch {
    /* Corrupt storage: start fresh. */
    return DEFAULT_STATE;
  }
}

function subscribeToStorage(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function readStorage(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export default function JourneyApp() {
  /* Saved progress is an external store (localStorage). The server snapshot
     is empty, so SSR renders defaults and the client then adopts saved
     language/progress without a hydration mismatch. */
  const savedRaw = useSyncExternalStore(subscribeToStorage, readStorage, () => null);
  const savedState = useMemo(() => parseSaved(savedRaw), [savedRaw]);
  const [override, setOverride] = useState<SavedState | null>(null);
  const state = override ?? savedState;
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const [selectedStage, setSelectedStage] = useState("choose");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const lang = state.lang;
  const dir = LOCALES.find((l) => l.id === lang)?.dir ?? "ltr";

  /* Every update persists immediately; switching language never resets
     journey/checklist/quiz progress. */
  const setState = useCallback(
    (updater: SavedState | ((prev: SavedState) => SavedState)) => {
      const next =
        typeof updater === "function"
          ? (updater as (prev: SavedState) => SavedState)(stateRef.current)
          : updater;
      stateRef.current = next;
      setOverride(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* Storage full/blocked: the guide still works for this visit. */
      }
    },
    [],
  );

  useEffect(() => {
    const openPanel = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const target = document.querySelector(anchor.getAttribute("href") ?? "");
      const panel = target instanceof HTMLDetailsElement ? target : target?.querySelector<HTMLDetailsElement>("details.panel") ?? target?.closest("details");
      if (panel) panel.open = true;
    };
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      const panel = target instanceof HTMLDetailsElement ? target : target?.querySelector<HTMLDetailsElement>("details.panel") ?? target?.closest("details");
      if (panel) panel.open = true;
      window.setTimeout(() => target?.scrollIntoView(), 60);
    }
    document.addEventListener("click", openPanel);
    return () => document.removeEventListener("click", openPanel);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "ur" ? "ur" : "en";
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const toggleIn = useCallback((key: "completed" | "checklist", id: string) => {
    setState((s) => ({
      ...s,
      [key]: s[key].includes(id)
        ? s[key].filter((x) => x !== id)
        : [...s[key], id],
    }));
  }, [setState]);

  const answerQuiz = useCallback((id: string, index: number) => {
    setState((s) => {
      const quizAnswers = { ...s.quizAnswers, [id]: index };
      const score = quiz.reduce(
        (sum, q) => sum + (quizAnswers[q.id] === q.answer ? 1 : 0),
        0,
      );
      return { ...s, quizAnswers, bestScore: Math.max(s.bestScore, score) };
    });
  }, [setState]);

  const goToStage = useCallback((stageId: string) => {
    setSelectedStage(stageId);
    document
      .getElementById("journey")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const shareHref = `https://wa.me/?text=${encodeURIComponent(
    `${ui.shareText[lang]} ${SITE_URL}`,
  )}`;
  const reportHref = `mailto:ghulammustafa.mf@gmail.com?subject=${encodeURIComponent(
    "Malaysia Student Journey — mistake report",
  )}`;

  return (
    <div className="app" data-theme={state.theme} dir={dir} lang={lang === "ur" ? "ur" : "en"}>
      <a className="skip-link" href="#main">
        {ui.skip[lang]}
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Malaysia Student Journey">
          <span className="brand-mark" aria-hidden="true">
            ✦
          </span>
          <span>
            <strong>Malaysia Student Journey</strong>
            <small>{ui.brandSub[lang]}</small>
          </span>
        </a>
        <nav className="site-nav" aria-label="Sections">
          <a href="#journey">{ui.navJourney[lang]}</a>
          <a href="#universities">{ui.navUniversities[lang]}</a>
          <a href="#checklist">{ui.navChecklist[lang]}</a>
          <a href="#timeline">{ui.navTimeline[lang]}</a>
          <a href="#quiz">{ui.navQuiz[lang]}</a>
          <a href="#life">{ui.navLife[lang]}</a>
          <a href="#faq">{ui.navFaq[lang]}</a>
        </nav>
        <div className="lang-toggle" role="group" aria-label={ui.language[lang]}>
          {LOCALES.map((locale) => (
            <button
              key={locale.id}
              type="button"
              aria-pressed={lang === locale.id}
              className={lang === locale.id ? "active" : undefined}
              onClick={() => setState((s) => ({ ...s, lang: locale.id }))}
            >
              {locale.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="theme-toggle"
          aria-label={ui.theme[lang]}
          aria-pressed={state.theme === "dark"}
          onClick={() =>
            setState((s) => ({ ...s, theme: s.theme === "dark" ? "light" : "dark" }))
          }
        >
          <span aria-hidden="true">{state.theme === "dark" ? "☀" : "☾"}</span>
        </button>
        <button type="button" className="menu-btn" aria-label="Menu" aria-expanded={drawerOpen} onClick={() => setDrawerOpen(true)}>
          <span aria-hidden="true">☰</span>
        </button>
      </header>

      {drawerOpen && <button type="button" className="drawer-overlay" aria-label="Close menu" onClick={() => setDrawerOpen(false)} />}
      <aside className={`drawer${drawerOpen ? " open" : ""}`} aria-hidden={!drawerOpen}>
        <div className="drawer-head">
          <strong>Malaysia Student Journey</strong>
          <button type="button" className="drawer-close" aria-label="Close menu" onClick={() => setDrawerOpen(false)}>✕</button>
        </div>
        <nav className="drawer-nav" aria-label="Sections">
          {[
            ["#journey", ui.navJourney[lang]],
            ["#universities", ui.navUniversities[lang]],
            ["#wizard", ui.whereAmI[lang]],
            ["#checklist", ui.navChecklist[lang]],
            ["#timeline", ui.navTimeline[lang]],
            ["#quiz", ui.navQuiz[lang]],
            ["#life", ui.navLife[lang]],
            ["#faq", ui.navFaq[lang]],
          ].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setDrawerOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="drawer-controls">
          <div className="lang-toggle" role="group" aria-label={ui.language[lang]}>
            {LOCALES.map((locale) => (
              <button key={locale.id} type="button" aria-pressed={lang === locale.id} className={lang === locale.id ? "active" : undefined} onClick={() => setState((st) => ({ ...st, lang: locale.id }))}>{locale.label}</button>
            ))}
          </div>
          <button type="button" className="theme-toggle" aria-label={ui.theme[lang]} aria-pressed={state.theme === "dark"} onClick={() => setState((st) => ({ ...st, theme: st.theme === "dark" ? "light" : "dark" }))}>
            <span aria-hidden="true">{state.theme === "dark" ? "☀" : "☾"}</span>
          </button>
        </div>
      </aside>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-inner">
            <p className="eyebrow fade-up">{ui.heroEyebrow[lang]}</p>
            <h1 className="fade-up delay-1">{ui.heroTitle[lang]}</h1>
            <p className="hero-sub fade-up delay-2">{ui.heroSub[lang]}</p>
            <div className="hero-actions fade-up delay-3">
              <a className="btn btn-gold" href="#wizard">
                {ui.whereAmI[lang]}
              </a>
              <a className="btn btn-ghost" href="#journey">
                {ui.begin[lang]}
              </a>
            </div>
            <p className="hero-progress fade-up delay-3">
              {state.completed.length} {ui.of[lang]} {stages.length} {ui.done[lang]}
              {state.completed.length < stages.length
                ? ` · ${ui.yourNextStep[lang]}: ${stages.find((stage) => !state.completed.includes(stage.id))?.title[lang]}`
                : ` · ✓ ${ui.completed[lang]}`}
            </p>
            <nav className="tools-row fade-up delay-3" aria-label={ui.tools[lang]}>
              <a href="#checklist"><span aria-hidden="true">✓</span>{ui.navChecklist[lang]}</a>
              <a href="#timeline"><span aria-hidden="true">◷</span>{ui.navTimeline[lang]}</a>
              <a href="#quiz"><span aria-hidden="true">?</span>{ui.navQuiz[lang]}</a>
            </nav>
          </div>
          <svg
            className="skyline"
            viewBox="0 0 1200 160"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M0 160 L0 120 L60 120 L60 90 L110 90 L110 130 L170 130 L170 70 L205 70 L205 130 L260 130 L260 100 L320 100 L320 140 L390 140 L390 60 L405 20 L420 60 L420 140 L480 140 L480 95 L540 95 L540 135 L610 135 L610 80 L650 80 L650 135 L720 135 L720 105 L780 105 L780 145 L850 145 L850 55 L865 15 L880 55 L880 145 L950 145 L950 90 L1010 90 L1010 130 L1080 130 L1080 75 L1130 75 L1130 125 L1200 125 L1200 160 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <line x1="405" y1="20" x2="405" y2="4" stroke="currentColor" strokeWidth="1.5" />
            <line x1="865" y1="15" x2="865" y2="2" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </section>

        <Journey
          lang={lang}
          selected={selectedStage}
          onSelect={setSelectedStage}
          completed={state.completed}
          onToggleComplete={(id) => toggleIn("completed", id)}
        />
        <Universities lang={lang} />

        <section className="section assist-section" aria-labelledby="assist-title">
          <div className="assist-card">
            <p className="eyebrow">{ui.assistEyebrow[lang]}</p>
            <h2 id="assist-title">{ui.assistTitle[lang]}</h2>
            <p className="assist-body">{ui.assistBody[lang]}</p>
            <div className="assist-contacts">
              {[
                { label: ui.assistPakistan[lang], display: "+92 331 0077865", tel: "+923310077865", wa: "923310077865" },
                { label: ui.assistMalaysia[lang], display: "+60 11-2116 4158", tel: "+601121164158", wa: "601121164158" },
              ].map((c) => (
                <div className="assist-contact" key={c.tel}>
                  <p className="assist-contact-label">
                    {c.label}{" · "}<span dir="ltr">{c.display}</span>
                  </p>
                  <div className="assist-actions">
                    <a
                      className="btn btn-gold assist-btn"
                      href={`https://wa.me/${c.wa}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${ui.assistWhatsApp[lang]} — ${c.label} ${c.display}`}
                    >
                      {ui.assistWhatsApp[lang]}
                    </a>
                    <a
                      className="btn btn-ghost assist-btn"
                      href={`tel:${c.tel}`}
                      aria-label={`${ui.assistCall[lang]} — ${c.label} ${c.display}`}
                    >
                      {ui.assistCall[lang]}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Wizard lang={lang} onGoToStage={goToStage} />
        <Checklist
          lang={lang}
          checked={state.checklist}
          onToggle={(id) => toggleIn("checklist", id)}
          onReset={() => setState((s) => ({ ...s, checklist: [] }))}
        />
        <Timeline lang={lang} />
        <Quiz
          lang={lang}
          answers={state.quizAnswers}
          best={state.bestScore}
          onAnswer={answerQuiz}
          onReset={() => setState((s) => ({ ...s, quizAnswers: {} }))}
        />
        <InfoFaqLinks lang={lang} />
      </main>

      <footer className="site-footer">
        <div className="footer-actions">
          <a className="btn btn-gold" href={shareHref} target="_blank" rel="noopener noreferrer">
            {ui.shareWhatsApp[lang]}
          </a>
          <a className="btn btn-ghost" href={reportHref}>
            {ui.reportMistake[lang]}
          </a>
        </div>
        <p>{ui.footerBuilt[lang]}</p>
        <p className="footer-website">
          {ui.footerWebsite[lang]}{" "}
          <a href="https://ghulam-mustafa.com" target="_blank" rel="noopener noreferrer" dir="ltr">
            ghulam-mustafa.com
          </a>
        </p>
        <p>{ui.footerOriginal[lang]}</p>
        <p className="footer-small">{ui.footerDisclaimer[lang]}</p>
        <p className="footer-small">{ui.lastChecked[lang]}</p>
      </footer>
    </div>
  );
}
