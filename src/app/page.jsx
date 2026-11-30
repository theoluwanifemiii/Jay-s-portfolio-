import content from '@/content/home.json';
import Hero from '@/components/home/Hero';
import About from '@/components/home/About';
import SectionHead from '@/components/home/SectionHead';
import CaseCard from '@/components/home/CaseCard';
import Experience from '@/components/home/Experience';
import Principles from '@/components/home/Principles';
import Skills from '@/components/home/Skills';
import Contact from '@/components/home/Contact';
import Motion from '@/components/home/Motion';

const CASE_THEMES = ['dark', 'accent', 'light'];

export default function Home() {
  const { meta, ui, nav, hero, about, work, experience, principles, skills, education, contact, footer } = content;

  return (
    <>
      <a className="skip-link" href="#content">{ui.skipLink}</a>
      <div className="page">
        <Hero hero={hero} nav={nav} meta={meta} ui={ui} />
        <main id="content" className="stack">
          <About about={about} />

          <section aria-labelledby="work-heading" className="stack">
            <SectionHead id="work" label={work.label} note={work.note} statement={work.statement} />
            {work.cases.map((item, i) => (
              <CaseCard
                key={item.id}
                item={item}
                index={i}
                total={work.cases.length}
                theme={item.theme || CASE_THEMES[i % CASE_THEMES.length]}
                labels={ui.caseLabels}
                linkLabel={ui.caseLink}
              />
            ))}
          </section>

          <Experience experience={experience} ui={ui} />
          <Principles principles={principles} />
          <Skills skills={skills} education={education} educationLabel={ui.educationLabel} />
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
