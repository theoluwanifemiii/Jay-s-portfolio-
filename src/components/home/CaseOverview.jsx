/** Challenge, My role and Approach columns on a homepage case card. */
export default function CaseOverview({ item, labels }) {
  const H = 'h4';
  const pad = (n) => String(n).padStart(2, '0');
  return (
    <div className="case__grid">
      <div className="case__col">
        <H className="type-label">{labels.challenge}</H>
        <p className="type-body">{item.challenge}</p>
      </div>
      <div className="case__col">
        <H className="type-label">{labels.role}</H>
        <ul className="case__list">
          {item.role.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>
      <div className="case__col">
        <H className="type-label">{labels.approach}</H>
        <ol className="case__list">
          {item.approach.map((step, i) => (
            <li key={step.title}>
              <strong>{pad(i + 1)}</strong> {step.title}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
