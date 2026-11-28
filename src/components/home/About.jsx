import Icon from '@/components/Icon';

export default function About({ about }) {
  return (
    <section id="about" className="card about" aria-labelledby="about-heading" data-reveal>
      <h2 id="about-heading" className="type-display-md">{about.heading}</h2>
      <div className="about__body">
        <p className="type-lede">{about.lede}</p>
        <div className="about__paras">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <ul className="focus-list">
          {about.focus.map((item) => (
            <li key={item}>
              <Icon name="plus" className="bullet" strokeWidth={2.5} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
