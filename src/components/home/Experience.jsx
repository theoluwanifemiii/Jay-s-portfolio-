export default function Experience({ experience }) {
  return (
    <section id="experience" className="card experience" aria-labelledby="experience-heading">
      <div className="experience__head">
        <h2 id="experience-heading" className="type-display-md" data-split>{experience.heading}</h2>
        <p className="experience__intro" data-reveal>{experience.intro}</p>
      </div>
      <ul>
        {experience.items.map((item) => (
          <li key={`${item.org}-${item.meta}`} className="experience__row" data-reveal>
            <h3 className="experience__org type-org">{item.org}</h3>
            <p className="experience__role">
              {item.role}
              <span>{item.meta}</span>
            </p>
            <p className="experience__text">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
