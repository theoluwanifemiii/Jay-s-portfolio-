import Icon from '@/components/Icon';
import TransitionLink from '@/components/motion/TransitionLink';
import { getCase } from '@/lib/cases';

export default function Experience({ experience, ui }) {
  return (
    <section id="experience" className="card experience" aria-labelledby="experience-heading">
      <div className="experience__head">
        <h2 id="experience-heading" className="type-display-md" data-split>{experience.heading}</h2>
        <p className="experience__intro" data-reveal>{experience.intro}</p>
      </div>

      {experience.groups.map((group) => (
        <div key={group.label} className="exp-group">
          <div className="exp-group__head" data-reveal>
            <h3 className="type-title">{group.label}</h3>
            {group.description ? <p className="exp-group__desc">{group.description}</p> : null}
          </div>
          <ul>
            {group.items.map((item) => (
              <li key={`${item.org}-${item.meta}`} className="experience__row" data-reveal>
                <h4 className="experience__org type-org">{item.org}</h4>
                <p className="experience__role">
                  {item.role}
                  <span>{item.meta}</span>
                </p>
                {item.cases ? (
                  <ul className="experience__links">
                    {item.cases.map(getCase).filter(Boolean).map((c) => (
                      <li key={c.id}>
                        <TransitionLink
                          className="link with-icon experience__link"
                          href={`/work/${c.id}`}
                          label={c.name}
                          aria-label={`${ui.experience.caseLink}: ${c.name}`}
                        >
                          {c.name.includes(' ') ? `${c.name.slice(0, c.name.lastIndexOf(' '))} ` : ''}
                          <span className="nowrap">
                            {c.name.slice(c.name.lastIndexOf(' ') + 1)}
                            <Icon name="arrow-right" className="nudge" />
                          </span>
                        </TransitionLink>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="experience__text">{item.text}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
