'use client';

import { useState } from 'react';
import MetricTile from './MetricTile';

export default function CaseCard({ item, index, total, theme, labels, toggle }) {
  const [expanded, setExpanded] = useState(false);
  const pad = (n) => String(n).padStart(2, '0');
  const approachId = `${item.id}-approach`;

  return (
    <article id={item.id} className={`card case theme-${theme}`} aria-labelledby={`${item.id}-name`} data-reveal>
      <div className="case__top type-meta">
        <span>{pad(index + 1)} / {pad(total)}</span>
        <span>{item.tags}</span>
      </div>

      <div className="case__head">
        <h3 id={`${item.id}-name`} className="case__name type-display-xl">{item.name}</h3>
        <p className="case__overview type-lead">{item.overview}</p>
      </div>

      {item.metrics?.length ? (
        <div className="metrics">
          {item.metrics.map((m) => (
            <MetricTile key={m.label} metric={m} />
          ))}
        </div>
      ) : null}

      <div className="case__grid">
        <div className="case__col">
          <h4 className="type-label">{labels.challenge}</h4>
          <p className="type-body">{item.challenge}</p>
        </div>
        <div className="case__col">
          <h4 className="type-label">{labels.role}</h4>
          <ul className="case__list">
            {item.role.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div className="case__col">
          <h4 className="type-label">{labels.approach}</h4>
          <ol id={approachId} className="case__list approach" data-expanded={expanded}>
            {item.approach.map((step, i) => (
              <li key={step.title}>
                <strong>{pad(i + 1)}</strong> {step.title}
                <div className="approach__detail" aria-hidden={!expanded}>
                  <div>
                    <p>{step.detail}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="case__foot">
        <ul className="case__learnings">
          {item.learnings.map((l) => (
            <li key={l} className="type-learning">{l}</li>
          ))}
        </ul>
        <button
          type="button"
          className="case__toggle link"
          aria-expanded={expanded}
          aria-controls={approachId}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? toggle.close : toggle.open}
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M6 1v10M1.5 6.5 6 11l4.5-4.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
          </svg>
        </button>
      </div>
    </article>
  );
}
