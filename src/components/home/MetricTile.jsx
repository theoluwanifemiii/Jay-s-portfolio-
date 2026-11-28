import Icon from '@/components/Icon';

// A "→" in a value (e.g. "44→78%") is drawn as an arrow icon and read as "to".
export default function MetricTile({ metric }) {
  // Only the last number counts up, so "44→78%" animates just the 78.
  const match = metric.value.match(/(\d+(?:\.\d+)?)(?!.*\d)/);
  const prefix = match ? metric.value.slice(0, match.index) : metric.value;
  const number = match ? match[1] : '';
  const suffix = match ? metric.value.slice(match.index + number.length) : '';

  return (
    <div className={`metric theme-${metric.theme}`} data-reveal>
      <p className="metric__value type-display-md">
        <span className="sr-only">{metric.value.replace(/\s*→\s*/g, ' to ')}</span>
        <span aria-hidden="true">
          {prefix.split('→').map((part, i) => (
            <span key={i}>
              {i > 0 ? <Icon name="arrow-right" size="0.8em" strokeWidth={3} className="metric__arrow" /> : null}
              {part}
            </span>
          ))}
          {number ? <span data-count={number}>{number}</span> : null}
          {suffix}
        </span>
      </p>
      <p className="metric__label">{metric.label}</p>
    </div>
  );
}
