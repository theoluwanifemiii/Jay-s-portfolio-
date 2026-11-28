export default function SectionHead({ id, label, note, statement }) {
  const headingId = `${id || label.toLowerCase().replace(/\s+/g, '-')}-heading`;
  return (
    <div id={id} className="section-head">
      <div className="section-head__label" data-reveal>
        <h2 id={headingId} className="section-head__title">
          <span className="dot" aria-hidden="true" />
          {label}
        </h2>
        {note ? <p className="section-head__note">{note}</p> : null}
      </div>
      <p className="section-head__statement type-statement" data-split>{statement}</p>
    </div>
  );
}
