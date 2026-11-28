import Image from 'next/image';
import Icon from '@/components/Icon';

export default function Contact({ contact, meta }) {
  return (
    <section id="contact" className="card contact" aria-labelledby="contact-heading" data-reveal>
      <div className="contact__panel">
        <h2 id="contact-heading" className="contact__heading type-display-lg">
          {contact.headingLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>
        <div className="contact__bottom">
          <p className="contact__text">{contact.text}</p>
          <a className="contact__email link" href={`mailto:${meta.email}`}>{meta.email}</a>
          <ul className="contact__links">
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
      <div className="contact__media">
        <Image
          src={contact.image.src}
          alt={contact.image.alt}
          fill
          loading="lazy"
          sizes="(max-width: 899px) 100vw, 45vw"
        />
      </div>
    </section>
  );
}
