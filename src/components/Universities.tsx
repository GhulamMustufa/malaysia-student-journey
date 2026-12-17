"use client";

import { useMemo, useState } from "react";
import { ui, type Locale } from "@/lib/content";
import { universities } from "@/lib/universities";

const FIELDS = ["Computing", "Business", "Engineering", "Health", "Hospitality", "Accounting"];
const REGIONS = ["KL / Selangor", "Penang", "Johor", "Other"];
const TYPES = ["Public", "Private", "Branch"];
const BUDGETS = [
  { label: "≤ RM20k", max: 20000 },
  { label: "≤ RM35k", max: 35000 },
  { label: "≤ RM50k", max: 50000 },
];

export default function Universities({ lang }: { lang: Locale }) {
  const [query, setQuery] = useState("");
  const [field, setField] = useState("");
  const [region, setRegion] = useState("");
  const [type, setType] = useState("");
  const [budget, setBudget] = useState(0);
  const [compare, setCompare] = useState<string[]>([]);
  const [showAll, setShowAll] = useState(false);

  const list = useMemo(
    () =>
      universities.filter(
        (u) =>
          (!query || `${u.name} ${u.short} ${u.city}`.toLowerCase().includes(query.toLowerCase())) &&
          (!field || u.fields.includes(field)) &&
          (!region || u.region === region) &&
          (!type || u.type === type) &&
          (!budget || (u.annual !== null && u.annual <= budget)),
      ),
    [query, field, region, type, budget],
  );
  const compared = universities.filter((u) => compare.includes(u.id));

  function toggleCompare(id: string) {
    setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length < 3 ? [...c, id] : c));
  }

  return (
    <section id="universities" className="section" aria-labelledby="uni-title">
      <div className="section-head">
        <h2 id="uni-title">{ui.uniTitle[lang]}</h2>
        <p>{ui.uniSub[lang]}</p>
      </div>

      <div className="uni-filters">
        <input
          className="uni-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={ui.uniSearch[lang]}
          aria-label={ui.uniSearch[lang]}
        />
        <label>
          {ui.budget[lang]}
          <select aria-label={ui.budget[lang]} value={budget} onChange={(e) => setBudget(Number(e.target.value))}>
            <option value={0}>{ui.all[lang]}</option>
            {BUDGETS.map((b) => (
              <option key={b.max} value={b.max}>{b.label}</option>
            ))}
          </select>
        </label>
        <label>
          {ui.field[lang]}
          <select aria-label={ui.field[lang]} value={field} onChange={(e) => setField(e.target.value)}>
            <option value="">{ui.all[lang]}</option>
            {FIELDS.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </label>
        <label>
          {ui.region[lang]}
          <select aria-label={ui.region[lang]} value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">{ui.all[lang]}</option>
            {REGIONS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </label>
        <label>
          {ui.type[lang]}
          <select aria-label={ui.type[lang]} value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">{ui.all[lang]}</option>
            {TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>

      <p className="uni-count" aria-live="polite">
        {list.length} / {universities.length} · {ui.verified[lang]}
      </p>

      {list.length === 0 ? <p className="note">{ui.noResults[lang]}</p> : null}

      <div className="uni-grid">
        {(showAll ? list : list.slice(0, 6)).map((u) => (
          <article key={u.id} className="uni-card">
            <div className="uni-top">
              <span className="uni-short">{u.short}</span>
              <span className="uni-type">{u.type}</span>
            </div>
            <h3>{u.name}</h3>
            <p className="uni-city">{u.city}</p>
            <p className="uni-fields">{u.fields.join(" · ")}</p>
            <p className="uni-fee">{u.fee ?? ui.checkFees[lang]}</p>
            <p className="uni-meta">
              {ui.intakes[lang]}: {u.intakes} · IELTS {u.ielts}
            </p>
            <div className="uni-actions">
              <a className="icon-btn" href={u.feesUrl ?? u.admissions} target="_blank" rel="noopener noreferrer" title={ui.officialFees[lang]} aria-label={`${ui.officialFees[lang]} — ${u.short}`}>
                <span aria-hidden="true">◈</span><small>{ui.officialFees[lang]}</small>
              </a>
              <a className="icon-btn" href={u.admissions} target="_blank" rel="noopener noreferrer" title={ui.admissions[lang]} aria-label={`${ui.admissions[lang]} — ${u.short}`}>
                <span aria-hidden="true">➜</span><small>{ui.admissions[lang]}</small>
              </a>
              <button
                type="button"
                className={`icon-btn${compare.includes(u.id) ? " active" : ""}`}
                aria-pressed={compare.includes(u.id)}
                disabled={!compare.includes(u.id) && compare.length >= 3}
                title={ui.compare[lang]}
                aria-label={`${ui.compare[lang]} — ${u.short}`}
                onClick={() => toggleCompare(u.id)}
              >
                <span aria-hidden="true">{compare.includes(u.id) ? "✓" : "⇄"}</span><small>{ui.compare[lang]}</small>
              </button>
            </div>
          </article>
        ))}
      </div>

      {list.length > 6 ? (
        <button type="button" className="see-more" aria-expanded={showAll} onClick={() => { const next = !showAll; setShowAll(next); if (!next) document.getElementById("universities")?.scrollIntoView({ behavior: "smooth" }); }}>
          {showAll ? ({en:"Show less ↑",ur:"کم دکھائیں ↑",roman:"Kam dikhayein ↑"}[lang]) : ({en:`See all ${list.length} universities ↓`,ur:`تمام ${list.length} یونیورسٹیاں دیکھیں ↓`,roman:`Tamam ${list.length} universities dekhein ↓`}[lang])}
        </button>
      ) : null}

      {compared.length > 1 ? (
        <div className="uni-compare" aria-live="polite">
          <h3>{ui.compare[lang]} ({compared.length}/3)</h3>
          <div className="uni-compare-grid">
            {compared.map((u) => (
              <div key={u.id}>
                <button
                  type="button"
                  className="uni-compare-remove"
                  aria-label={`${{ en: "Remove", ur: "ہٹائیں", roman: "Hatayein" }[lang]} — ${u.short}`}
                  onClick={() => toggleCompare(u.id)}
                >
                  ×
                </button>
                <strong>{u.short}</strong>
                <span>{u.city} · {u.type}</span>
                <span>{u.fee ?? ui.checkFees[lang]}</span>
                <span>{ui.intakes[lang]}: {u.intakes}</span>
                <span>IELTS {u.ielts}</span>
                <a href={u.feesUrl ?? u.admissions} target="_blank" rel="noopener noreferrer">
                  {ui.officialFees[lang]} ↗
                </a>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
