'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { EASE_OUT, EASE_IN_OUT, onIntro } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const exists = (selector) => document.querySelector(selector) !== null;

/**
 * Page motion. Renders nothing; animates elements marked with data attributes:
 *   data-intro        fades up when the page first appears
 *   data-split-intro  heading whose lines rise from a mask when the page first appears
 *   data-split        heading or lede whose lines rise from a mask on scroll (SplitText)
 *   data-reveal       card or block that fades up on scroll (ScrollTrigger.batch)
 *   data-stagger      list whose items fade up one after another on scroll
 *   data-parallax     photo that drifts slightly as it scrolls past
 *   data-count        number that counts up on scroll
 *   data-draw         underline that draws in on scroll
 * Everything is skipped when the visitor prefers reduced motion.
 */
export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', (context) => {
      let cancelled = false;

      const run = () => {
        // ── Intro: plays as the preloader or page transition lifts ──
        const intro = gsap.timeline({ defaults: { ease: EASE_OUT } });
        if (exists('[data-hero-line]')) {
          intro
            .set('.hero__name', { visibility: 'visible' })
            .fromTo('[data-hero-line]', { yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: 0.1 }, 0);
        }
        if (exists('.hero__media')) {
          intro
            .fromTo('.hero__media', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: EASE_IN_OUT }, 0.1)
            .fromTo('.hero__media img', { scale: 1.2 }, { scale: 1, duration: 1.8 }, 0.1);
        }
        document.querySelectorAll('[data-split-intro]').forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
            onSplit: (self) => {
              gsap.set(el, { visibility: 'visible' });
              intro.fromTo(self.lines, { yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: 0.1 }, 0);
            },
          });
        });
        if (exists('[data-intro]')) {
          intro.fromTo('[data-intro]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 0.35);
        }

        // ── Headings and ledes: lines rise from a mask ──
        document.querySelectorAll('[data-split]').forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
            autoSplit: true,
            onSplit: (self) => {
              gsap.set(el, { visibility: 'visible' });
              return gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.1,
                ease: EASE_OUT,
                stagger: 0.08,
                scrollTrigger: { trigger: el, start: 'top 90%', once: true },
              });
            },
          });
        });

        // ── Cards and blocks: fade up, batched so neighbours stagger ──
        gsap.set('[data-reveal]', { autoAlpha: 0, y: 48 });
        ScrollTrigger.batch('[data-reveal]', {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1, ease: EASE_OUT, stagger: 0.1, overwrite: true }),
        });

        // ── Lists: items one after another ──
        document.querySelectorAll('[data-stagger]').forEach((list) => {
          gsap.from(list.children, {
            autoAlpha: 0,
            y: 16,
            duration: 0.7,
            ease: EASE_OUT,
            stagger: 0.06,
            scrollTrigger: { trigger: list, start: 'top 90%', once: true },
          });
        });

        // ── Photos: slight parallax drift ──
        document.querySelectorAll('[data-parallax]').forEach((frame) => {
          const img = frame.querySelector('img');
          if (!img) return;
          gsap.fromTo(
            img,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: 'none',
              scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        });

        // ── Metric values count up (for "44→78%" only the 78 counts) ──
        document.querySelectorAll('[data-count]').forEach((el) => {
          const target = parseFloat(el.dataset.count);
          const decimals = (el.dataset.count.split('.')[1] || '').length;
          const counter = { v: 0 };
          el.textContent = (0).toFixed(decimals);
          gsap.to(counter, {
            v: target,
            duration: 1.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            onUpdate: () => {
              el.textContent = counter.v.toFixed(decimals);
            },
          });
        });

        // ── Underlines draw in from the left ──
        document.querySelectorAll('[data-draw]').forEach((line) => {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.2,
              ease: EASE_IN_OUT,
              scrollTrigger: { trigger: line, start: 'top 95%', once: true },
            },
          );
        });

        ScrollTrigger.refresh();
      };

      // Split text only once the web font has loaded, so line breaks are measured correctly.
      const stop = onIntro(() => {
        document.fonts.ready.then(() => {
          if (!cancelled) context.add(run);
        });
      });

      return () => {
        cancelled = true;
        stop();
      };
    });

    return () => mm.revert();
  });

  return null;
}
