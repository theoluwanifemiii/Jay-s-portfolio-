export default function MetricTile({ metric }) {
  // Only the last number counts up, so "44→78%" animates just the 78.
  const match = metric.value.match(/(\d+(?:\.\d+)?)(?!.*\d)/);
  const prefix = match ? metric.value.slice(0, match.index) : metric.value;
  const number = match ? match[1] : '';
  const suffix = match ? metric.value.slice(match.index + number.length) : '';

  return (
    <div className={`metric theme-${metric.theme}`} data-reveal>
      <p className="metric__value type-display-md">
        <span className="sr-only">{metric.value}</span>
        <span aria-hidden="true">
          {prefix}
          {number ? <span data-count={number}>{number}</span> : null}
          {suffix}
        </span>
      </p>
      <p className="metric__label">{metric.label}</p>
    </div>
  );
}
