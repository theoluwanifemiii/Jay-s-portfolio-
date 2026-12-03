import Image from 'next/image';
import Icon from '@/components/Icon';

export default function Contact({ contact, meta }) {
  return (
    <section id="contact" className="card contact" aria-labelledby="contact-heading">
      <div className="contact__panel">
        <h2 id="contact-heading" className="contact__heading type-display-lg" data-split>
          {contact.headingLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>
        <div className="contact__bottom">
          <p className="contact__text" data-reveal>{contact.text}</p>
          <a className="contact__email link" href={`mailto:${meta.email}`}>
            {meta.email}
            <span className="contact__underline" aria-hidden="true" data-draw />
          </a>
          <ul className="contact__links" data-stagger>
            {contact.links.map((l) => {
              const external = l.href.startsWith('http');
              return (
                <li key={l.href}>
                  <a
                    className="link with-icon"
                    href={l.href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {l.label}
                    {l.icon ? <Icon name={l.icon} /> : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="contact__media" data-parallax>
        <Image
          src={contact.image.src}
          alt={contact.image.alt}
          fill
          loading="lazy"
          quality={92}
          sizes="(max-width: 899px) 100vw, 45vw"
        />
      </div>
    </section>
  );
}
