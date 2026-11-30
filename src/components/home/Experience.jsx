import Icon from '@/components/Icon';
import TransitionLink from '@/components/motion/TransitionLink';
import { cases } from '@/lib/cases';
import { nameSize } from '@/lib/text';

function Row({ org, role, meta, children, long }) {
  return (
    <li className="experience__row" data-reveal>
      <h4 className={`experience__org type-org ${long ? nameSize(org) : ''}`}>{org}</h4>
      <p className="experience__role">
        {role}
        <span>{meta}</span>
      </p>
      {children}
    </li>
  );
}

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
            {group.kind === 'cases'
              ? cases.map((c) => (
                  <Row key={c.id} org={c.name} role={c.study.role || 'Product Manager'} meta={c.tags} long>
                    <p className="experience__text">
                      <TransitionLink
                        className="link with-icon experience__link"
                        href={`/work/${c.id}`}
                        label={c.name}
                        aria-label={`${ui.experience.caseLink}: ${c.name}`}
                      >
                        {ui.experience.caseLink}
                        <Icon name="arrow-right" className="nudge" />
                      </TransitionLink>
                    </p>
                  </Row>
                ))
              : group.items.map((item) => (
                  <Row key={`${item.org}-${item.meta}`} org={item.org} role={item.role} meta={item.meta}>
                    <p className="experience__text">{item.text}</p>
                  </Row>
                ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
