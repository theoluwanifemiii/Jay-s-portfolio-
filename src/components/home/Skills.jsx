export default function Skills({ skills, education, educationLabel }) {
  return (
    <section className="card skills" aria-label="Skills and education" data-reveal>
      {skills.map((s) => (
        <div key={s.group} className="skills__group">
          <h3 className="type-label">{s.group}</h3>
          <p className="skills__items">{s.items}</p>
        </div>
      ))}
      <div className="skills__group">
        <h3 className="type-label">{educationLabel}</h3>
        <dl className="education">
          {education.map((e) => (
            <div key={e.title}>
              <dt>{e.title}</dt>
              <dd>{e.school}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
