'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { EASE_OUT, EASE_IN_OUT, releaseIntro } from '@/lib/motion';

gsap.registerPlugin(useGSAP);

const pageLoaded = () =>
  new Promise((resolve) => {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', resolve, { once: true });
  });

/** First visit per browser session: name reveal and a 000→100 counter, then the panel lifts. */
export default function Preloader({ lines, caption }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      if (!html.dataset.preload) return;

      const count = root.current.querySelector('.preloader__count');
      const bar = root.current.querySelector('.preloader__bar');
      const progress = { v: 0 };
      const ready = Promise.race([pageLoaded(), new Promise((r) => setTimeout(r, 3000))]);

      const tl = gsap.timeline();
      tl.fromTo('.preloader__inner', { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: EASE_OUT, stagger: 0.08 })
        .fromTo('.preloader__foot', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 0.3)
        .to(
          progress,
          {
            v: 100,
            duration: 1.5,
            ease: 'power2.inOut',
            onUpdate: () => {
              count.textContent = String(Math.round(progress.v)).padStart(3, '0');
              bar.style.transform = `scaleX(${progress.v / 100})`;
            },
          },
          0.15,
        )
        .addPause('+=0', () => {
          ready.then(() => tl.play());
        })
        .to('.preloader__inner', { yPercent: -110, duration: 0.6, ease: 'power3.in', stagger: 0.05 })
        .to('.preloader__foot', { autoAlpha: 0, duration: 0.3 }, '<')
        .to(root.current, { yPercent: -100, duration: 1, ease: EASE_IN_OUT }, '-=0.15')
        .add(releaseIntro, '-=0.55')
        .add(() => {
          delete html.dataset.preload;
          try {
            sessionStorage.setItem('jo-preloaded', '1');
          } catch {
            /* storage blocked: it just plays again next visit */
          }
        });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <p className="preloader__name">
        {lines.map((line) => (
          <span key={line} className="line-mask">
            <span className="preloader__inner">{line}</span>
          </span>
        ))}
      </p>
      <div className="preloader__foot">
        <span>{caption}</span>
        <span className="preloader__count">000</span>
      </div>
      <span className="preloader__bar" />
    </div>
  );
}
