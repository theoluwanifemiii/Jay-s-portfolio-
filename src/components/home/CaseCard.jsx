import Icon from '@/components/Icon';
import TransitionLink from '@/components/motion/TransitionLink';
import { nameSize } from '@/lib/text';
import MetricTile from './MetricTile';
import CaseOverview from './CaseOverview';

export default function CaseCard({ item, index, total, theme, labels, linkLabel }) {
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <article id={item.id} className={`card case theme-${theme}`} aria-labelledby={`${item.id}-name`} data-reveal>
      <div className="case__top type-meta">
        <span>{pad(index + 1)} / {pad(total)}</span>
        <span>{item.tags}</span>
      </div>

      <div className="case__head">
        <h3 id={`${item.id}-name`} className={`case__name type-display-xl ${nameSize(item.name)}`} data-split>{item.name}</h3>
        <p className="case__overview type-lead">{item.overview}</p>
      </div>

      {item.metrics?.length ? (
        <div className="metrics">
          {item.metrics.map((m) => (
            <MetricTile key={m.label} metric={m} />
          ))}
        </div>
      ) : null}

      <CaseOverview item={item} labels={labels} />

      <div className="case__foot">
        <ul className="case__learnings">
          {item.learnings.map((l) => (
            <li key={l} className="type-learning">{l}</li>
          ))}
        </ul>
        <TransitionLink className="case__link link with-icon" href={`/work/${item.id}`} label={item.name} aria-label={`${linkLabel}: ${item.name}`}>
          {linkLabel}
          <Icon name="arrow-right" className="nudge" />
        </TransitionLink>
      </div>
    </article>
  );
}
