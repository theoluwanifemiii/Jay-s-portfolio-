import Image from 'next/image';
import HeroMenu from './HeroMenu';

export default function Hero({ hero, nav, meta, ui }) {
  return (
    <header id="top" className="card hero">
      <div className="hero__text">
        <div className="hero__top">
          <nav className="nav" aria-label="Primary">
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <a className="link" href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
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
            <a className="hero__cta link" href={hero.cta.href}>{hero.cta.label}</a>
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
        <HeroMenu nav={nav} meta={meta} labels={ui.menu} />
      </div>
    </header>
  );
}
