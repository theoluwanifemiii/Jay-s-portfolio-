import SectionHead from './SectionHead';

export default function Principles({ principles }) {
  return (
    <section className="stack" aria-labelledby="principles-heading">
      <SectionHead id="principles" label={principles.label} statement={principles.statement} />
      <ol className="principles">
        {principles.items.map((p, i) => (
          <li key={p.title} className={`principle theme-${p.theme || 'light'}`} data-reveal>
            <span className="principle__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div className="principle__body">
              <h3 className="type-title">{p.title}</h3>
              <p className="principle__text">{p.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
