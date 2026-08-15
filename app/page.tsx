"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { servicePlans, type ServicePlan } from "./plans";

type PlanFilter = "all" | "shuttle" | "note" | "suspension";

const filters: { id: PlanFilter; label: string; count: number }[] = [
  { id: "all", label: "All plans", count: servicePlans.length },
  {
    id: "shuttle",
    label: "With shuttle",
    count: servicePlans.filter((plan) => plan.hasShuttle).length,
  },
  {
    id: "note",
    label: "Note-aligned",
    count: servicePlans.filter((plan) => plan.noteAligned).length,
  },
  {
    id: "suspension",
    label: "Full suspension",
    count: servicePlans.filter((plan) => plan.mode === "Full suspension").length,
  },
];

function matchesFilter(plan: ServicePlan, filter: PlanFilter) {
  if (filter === "shuttle") return plan.hasShuttle;
  if (filter === "note") return plan.noteAligned;
  if (filter === "suspension") return plan.mode === "Full suspension";
  return true;
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<PlanFilter>("all");
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };

    document.addEventListener("keydown", focusSearch);
    return () => document.removeEventListener("keydown", focusSearch);
  }, []);

  const visiblePlans = useMemo(() => {
    const term = query.trim().toLowerCase();

    return servicePlans.filter((plan) => {
      if (!matchesFilter(plan, activeFilter)) return false;
      if (!term) return true;

      const searchable = [
        `plan ${plan.id}`,
        `plan ${String(plan.id).padStart(2, "0")}`,
        plan.label,
        plan.affected,
        plan.movement,
        plan.missions,
        plan.mode,
        plan.hasShuttle ? "shuttle" : "",
        plan.noteAligned ? "note aligned traffic controller note" : "",
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(term);
    });
  }, [activeFilter, query]);

  const resetFinder = () => {
    setQuery("");
    setActiveFilter("all");
    searchRef.current?.focus();
  };

  return (
    <main id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Line 3 ASP home">
          <span className="brand-mark" aria-hidden="true">
            L3
          </span>
          <span>
            <strong>Line 3 Operations</strong>
            <small>Public quick reference</small>
          </span>
        </a>
        <div className="header-meta">
          <span>OPE-IN-00598</span>
          <span>REV A01</span>
        </div>
      </header>

      <section className="hero" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow">Alternative service plan library</p>
          <h1 id="page-title">Train movements for every disruption scenario.</h1>
          <p className="hero-lead">
            Search the 23 Line 3 plans by station, failure, point, mission ID or
            service type. Movement details follow the Traffic Controller note
            where the source narrative conflicts or is incomplete.
          </p>
          <a className="primary-link" href="#plan-finder">
            Find a service plan
            <span aria-hidden="true">&darr;</span>
          </a>
        </div>

        <aside className="hero-panel" aria-label="Plan library summary">
          <div className="metric metric-primary">
            <strong>23</strong>
            <span>disruption scenarios</span>
          </div>
          <div className="metric-row">
            <div className="metric">
              <strong>22</strong>
              <span>stations</span>
            </div>
            <div className="metric">
              <strong>8</strong>
              <span>shuttle plans</span>
            </div>
            <div className="metric">
              <strong>6</strong>
              <span>note-aligned</span>
            </div>
          </div>
          <div className="legend" aria-label="Diagram legend">
            <span>
              <i className="legend-line service" aria-hidden="true" />
              Operating service
            </span>
            <span>
              <i className="legend-line shuttle" aria-hidden="true" />
              Shuttle movement
            </span>
            <span>
              <i className="legend-block" aria-hidden="true" />
              Unavailable section
            </span>
          </div>
        </aside>
      </section>

      <section className="source-notice" aria-label="Important source notice">
        <div className="notice-index">READ FIRST</div>
        <p>
          This public page is a quick reference derived from OPE-IN-00598 Rev.
          A01. Use headway regulation for all alternative service plans. The
          latest controlled instruction and OCC direction remain authoritative.
        </p>
      </section>

      <section className="finder" id="plan-finder" aria-labelledby="plans-heading">
        <div className="finder-heading">
          <div>
            <p className="eyebrow">Movement library</p>
            <h2 id="plans-heading">Plan finder</h2>
          </div>
          <p>
            Open any card to inspect the original movement diagram from the
            attached ASP.
          </p>
        </div>

        <div className="finder-controls">
          <label className="search-box">
            <span className="field-label">Search plans</span>
            <span className="search-input-wrap">
              <span className="search-symbol" aria-hidden="true" />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={'Try "3E2", "Mission 1594" or "shuttle"'}
                aria-label="Search alternative service plans"
              />
              {query ? (
                <button
                  className="clear-search"
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                >
                  Clear
                </button>
              ) : (
                <kbd aria-label="Keyboard shortcut: slash">/</kbd>
              )}
            </span>
          </label>

          <div className="filter-group" aria-label="Filter plans">
            <span className="field-label">Show</span>
            <div className="filter-buttons">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  className={activeFilter === filter.id ? "is-active" : ""}
                  aria-pressed={activeFilter === filter.id}
                  aria-controls="plan-list"
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.label}
                  <span>{filter.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="results-bar" aria-live="polite">
          <strong>
            {visiblePlans.length} {visiblePlans.length === 1 ? "plan" : "plans"}
          </strong>
          <span>{query ? `matching "${query}"` : "ready for review"}</span>
        </div>

        {visiblePlans.length ? (
          <div className="plan-list" id="plan-list">
            {visiblePlans.map((plan) => (
              <article
                className={`plan-card ${
                  plan.mode === "Full suspension" ? "is-suspension" : ""
                }`}
                key={plan.id}
              >
                <div className="plan-rail" aria-hidden="true">
                  <span>PLAN</span>
                  <strong>{String(plan.id).padStart(2, "0")}</strong>
                </div>

                <div className="plan-body">
                  <div className="plan-heading">
                    <div>
                      <div className="badges">
                        <span className="status-badge">{plan.mode}</span>
                        {plan.hasShuttle ? (
                          <span className="shuttle-badge">Shuttle included</span>
                        ) : null}
                        {plan.noteAligned ? (
                          <span
                            className="note-badge"
                            title="Traffic Controller note and mission assignment take precedence over conflicting or incomplete service narrative."
                          >
                            Note-aligned
                          </span>
                        ) : null}
                      </div>
                      <h3>{plan.label}</h3>
                    </div>
                    <span className="plan-code">
                      ASP-{String(plan.id).padStart(2, "0")}
                    </span>
                  </div>

                  <dl className="plan-details">
                    <div>
                      <dt>Affected area / failure</dt>
                      <dd>{plan.affected}</dd>
                    </div>
                    <div className="movement-detail">
                      <dt>Train movement</dt>
                      <dd>{plan.movement}</dd>
                    </div>
                    <div>
                      <dt>Mission / temporary mission</dt>
                      <dd>{plan.missions}</dd>
                    </div>
                  </dl>

                  {plan.noteAligned ? (
                    <p className="alignment-note">
                      Traffic Controller note and mission assignment used where
                      the service narrative conflicts or is incomplete.
                    </p>
                  ) : null}

                  <details className="diagram-details">
                    <summary>
                      <span>View train movement diagram</span>
                      <span className="summary-action" aria-hidden="true">
                        Open
                      </span>
                    </summary>
                    <figure className="movement-figure">
                      <div className="diagram-viewport">
                        <img
                          src={plan.image}
                          alt={`Plan ${String(plan.id).padStart(2, "0")} train movement diagram for ${plan.affected}`}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <figcaption>
                        Source diagram from OPE-IN-00598 Rev. A01.
                        <a href={plan.image} target="_blank" rel="noreferrer">
                          Open full-size image
                        </a>
                      </figcaption>
                    </figure>
                  </details>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state" role="status">
            <span aria-hidden="true">00</span>
            <h3>No matching plan</h3>
            <p>Try a station code, failure type, point number or mission ID.</p>
            <button type="button" onClick={resetFinder}>
              Reset plan finder
            </button>
          </div>
        )}
      </section>

      <footer>
        <div>
          <strong>Line 3 Alternative Service Plans</strong>
          <span>OPE-IN-00598 / Rev. A01</span>
        </div>
        <p>
          Public, read-only quick reference. No login or personal data collection.
        </p>
        <a href="#top">Back to top &uarr;</a>
      </footer>
    </main>
  );
}
