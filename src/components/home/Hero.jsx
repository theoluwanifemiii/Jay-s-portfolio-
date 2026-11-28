import Image from 'next/image';
import Icon from '@/components/Icon';
import HeroMenu from './HeroMenu';

export default function Hero({ hero, nav, meta, ui }) {
  return (
    <header id="top" className="card hero">
      <div className="hero__text">
        <div className="hero__top">
          <div className="hero__bar">
            <a className="monogram" href="#top" aria-label={meta.name}>
              {hero.monogram}
            </a>
            <nav className="nav" aria-label="Primary">
              <ul>
                {nav.map((item) => (
                  <li key={item.href}>
                    <a className="link" href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <HeroMenu nav={nav} meta={meta} labels={ui.menu} />
          </div>
          <h1 className="hero__name type-display-lg">
            {hero.nameLines.map((line) => (
              <span key={line} data-hero-line>{line}</span>
            ))}
          </h1>
        </div>
        <div className="hero__bottom">
          <p className="hero__statement type-lead">{hero.statement}</p>
          <div className="hero__meta">
            <p>{hero.role}</p>
            <a className="hero__cta link with-icon" href={hero.cta.href}>
              {hero.cta.label}
              {hero.cta.icon ? <Icon name={hero.cta.icon} /> : null}
            </a>
          </div>
        </div>
      </div>
      <div className="hero__media">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          sizes="(max-width: 899px) 100vw, 48vw"
          data-hero-photo
        />
      </div>
    </header>
  );
}
