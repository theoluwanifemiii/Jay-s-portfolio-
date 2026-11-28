'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { nameSize } from '@/lib/text';
import { EASE_OUT, EASE_IN_OUT, prefersReducedMotion, releaseIntro } from '@/lib/motion';

const TransitionContext = createContext(null);
export const usePageTransition = () => useContext(TransitionContext);

/** A dark panel rises over the page, shows where you're going, then lifts off the new page. */
export default function PageTransition({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const panel = useRef(null);
  const pending = useRef(null);
  const [label, setLabel] = useState('');

  const reveal = useCallback(() => {
    const target = pending.current;
    if (!target) return;
    if (target.hash) {
      document.querySelector(target.hash)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        gsap
          .timeline({
            onComplete: () => {
              gsap.set(panel.current, { display: 'none' });
              pending.current = null;
            },
          })
          .to('.pt__inner', { yPercent: -110, duration: 0.5, ease: 'power3.in' })
          .to(panel.current, { yPercent: -100, duration: 0.9, ease: EASE_IN_OUT }, '-=0.1')
          .add(releaseIntro, '-=0.6');
      }),
    );
  }, []);

  const navigate = useCallback(
    (href, nextLabel) => {
      const url = new URL(href, window.location.href);
      if (prefersReducedMotion()) {
        router.push(href);
        return;
      }
      if (pending.current) return;
      pending.current = { path: url.pathname, hash: url.hash };
      setLabel(nextLabel || '');
      document.documentElement.dataset.cover = 'on';

      gsap
        .timeline()
        .set(panel.current, { display: 'flex', yPercent: 100 })
        .to(panel.current, { yPercent: 0, duration: 0.8, ease: EASE_IN_OUT })
        .fromTo('.pt__inner', { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: EASE_OUT }, '-=0.3')
        .add(() => {
          if (url.pathname === window.location.pathname) reveal();
          else router.push(href, { scroll: false });
        }, '-=0.2');
    },
    [router, reveal],
  );

  useEffect(() => {
    if (pending.current && pending.current.path === pathname) reveal();
  }, [pathname, reveal]);

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
      <div ref={panel} className="pt" aria-hidden="true">
        <span className="line-mask">
          <span className={`pt__inner type-display-lg ${nameSize(label)}`}>{label}</span>
        </span>
      </div>
    </TransitionContext.Provider>
  );
}
