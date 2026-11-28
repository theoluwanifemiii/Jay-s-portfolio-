import Image from 'next/image';
import { notFound } from 'next/navigation';
import content from '@/content/home.json';
import { cases, getCase } from '@/lib/cases';
import MetricTile from '@/components/home/MetricTile';
import Icon from '@/components/Icon';
import SectionHead from '@/components/home/SectionHead';
import Contact from '@/components/home/Contact';
import Motion from '@/components/home/Motion';
import TransitionLink from '@/components/motion/TransitionLink';
import { nameSize } from '@/lib/text';

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) return {};
  const title = `${item.name} | ${content.ui.caseStudy.metaTitleSuffix} | ${content.meta.name}`;
  const description = item.overview;
  return {
    title,
    description,
    alternates: { canonical: `/work/${item.id}` },
    openGraph: { title, description },
  };
}

const pad = (n) => String(n).padStart(2, '0');

function Prose({ paragraphs }) {
  return (
    <div className="cs-prose">
      {paragraphs.map((p) => (
        <p key={p.slice(0, 40)}>{p}</p>
      ))}
    </div>
  );
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) notFound();

  const { ui, meta, contact, footer } = content;
  const L = ui.caseStudy;
  const s = item.study;
  const index = cases.indexOf(item);
  const next = cases[(index + 1) % cases.length];
  const initiativeThemes = ['dark', 'accent', 'light', 'light'];

  const facts = [
    s.role && { label: L.role, value: s.role },
    s.live && {
      label: L.live,
      value: (
        <a className="link with-icon" href={s.live.href} target="_blank" rel="noopener noreferrer">
          {s.live.label}
          <Icon name="arrow-up-right" />
        </a>
      ),
    },
  ].filter(Boolean);

  return (
    <>
      <a className="skip-link" href="#content">{ui.skipLink}</a>
      <div className="page">
        <header id="top" className={`card cs-hero theme-${item.theme}`}>
          <nav className="cs-hero__nav type-meta" aria-label="Primary" data-intro>
            <TransitionLink className="monogram link" href="/" label={L.home} aria-label={L.home}>
              {content.hero.monogram}
            </TransitionLink>
            <TransitionLink className="link with-icon" href="/#work" label={content.work.label}>
              <Icon name="arrow-left" />
              {L.back}
            </TransitionLink>
          </nav>

          <div className="case__top type-meta" data-intro>
            <span>{pad(index + 1)} / {pad(cases.length)}</span>
            <span>{s.discipline || item.tags}</span>
          </div>

          <div className="case__head">
            <h1 className={`case__name type-display-xl ${nameSize(item.name)}`} data-split-intro>{item.name}</h1>
            <p className="case__overview type-lead" data-intro>{item.overview}</p>
          </div>

          {facts.length ? (
            <dl className="cs-facts" data-intro>
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="type-label">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </header>

        <main id="content" className="stack">
          {item.metrics?.length ? (
            <section className="stack" aria-labelledby="outcomes-heading">
              <h2 id="outcomes-heading" className="sr-only">{L.outcomes}</h2>
              <div className="metrics">
                {item.metrics.map((m) => (
                  <MetricTile key={m.label} metric={m} />
                ))}
              </div>
            </section>
          ) : null}

          <section className="card cs-split" aria-labelledby="overview-heading">
            <h2 id="overview-heading" className="type-display-md" data-split>{L.overview}</h2>
            <div className="cs-split__body">
              <p className="type-lede" data-split>{s.overview[0]}</p>
              {s.overview.length > 1 ? <Prose paragraphs={s.overview.slice(1)} /> : null}
            </div>
          </section>

          <section className={`card cs-split theme-${item.theme === 'light' ? 'dark' : item.theme}`} aria-labelledby="problem-heading" data-reveal>
            <h2 id="problem-heading" className="cs-split__heading type-org" data-split>{s.problemHeading}</h2>
            <div className="cs-split__body">
              <p className="type-lede" data-split>{s.problem[0]}</p>
              {s.problem.length > 1 ? <Prose paragraphs={s.problem.slice(1)} /> : null}
            </div>
          </section>

          {s.initiatives?.length ? (
            <section className="stack" aria-labelledby="initiatives-heading">
              <SectionHead id="initiatives" label={s.initiativesLabel} statement={s.initiativesStatement} />
              <ol className="cs-tiles">
                {s.initiatives.map((it, i) => (
                  <li key={it.title} className={`principle theme-${initiativeThemes[i % initiativeThemes.length]}`} data-reveal>
                    <span className="principle__num" aria-hidden="true">{pad(i + 1)}</span>
                    <div className="principle__body">
                      <h3 className="type-title">{it.title}</h3>
                      <p className="principle__text">{it.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <section className="card cs-work" aria-label={`${L.myRole} and ${s.approachHeading.toLowerCase()}`} data-reveal>
            <div className="cs-work__col">
              <h2 className="type-label">{L.myRole}</h2>
              {s.roleIntro ? <p className="cs-work__intro">{s.roleIntro}</p> : null}
              <ul className="cs-role" data-stagger>
                {s.roleItems.map((r) => (
                  <li key={r}>
                  <Icon name="plus" className="bullet" strokeWidth={2.5} />
                  {r}
                </li>
                ))}
              </ul>
            </div>
            <div className="cs-work__col">
              <h2 className="type-label">{s.approachHeading}</h2>
              <ol className="cs-steps" data-stagger>
                {s.approach.map((step, i) => (
                  <li key={step.title}>
                    <span className="cs-steps__num" aria-hidden="true">{pad(i + 1)}</span>
                    <div>
                      <h3 className="cs-steps__title">{step.title}</h3>
                      <p className="cs-steps__text">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {s.gallery?.images?.length ? (
            <section className="stack" aria-labelledby="gallery-heading">
              <SectionHead id="gallery" label={s.gallery.label} statement={s.gallery.statement} />
              <ul className="gallery">
                {s.gallery.images.map((img) => (
                  <li key={img.src} className="gallery__item" data-reveal>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                    />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="card cs-learn" aria-labelledby="learnings-heading">
            <h2 id="learnings-heading" className="type-display-md" data-split>{s.learningsHeading}</h2>
            <ol className="cs-learn__list" data-stagger>
              {s.learnings.map((l) => (
                <li key={l}>
                  <Icon name="plus" className="bullet cs-learn__num" strokeWidth={2.5} />
                  <p className="type-learning">{l}</p>
                </li>
              ))}
            </ol>
            {s.note ? <p className="cs-note">{s.note}</p> : null}
          </section>

          <TransitionLink href={`/work/${next.id}`} label={next.name} className={`card cs-next theme-${next.theme}`} data-reveal>
            <span className="cs-next__label type-meta">{L.next} · {pad(cases.indexOf(next) + 1)} / {pad(cases.length)}</span>
            <span className={`cs-next__name type-display-lg ${nameSize(next.name)}`}>
              {next.name} <Icon name="arrow-right" size="0.7em" strokeWidth={3} className="cs-next__arrow" />
            </span>
            <span className="cs-next__overview type-lead">{next.overview}</span>
          </TransitionLink>

          <Contact contact={contact} meta={meta} />
        </main>
        <footer className="footer">
          <p>{footer.left}</p>
          <p>{footer.right}</p>
        </footer>
      </div>
      <Motion />
    </>
  );
}
