'use client';

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import Icon from '@/components/Icon';
import { EASE_OUT, EASE_IN_OUT, prefersReducedMotion } from '@/lib/motion';

/** Three-line menu glyph drawn on Lucide's 24px grid; GSAP folds it into an X. */
function BurgerGlyph({ className }) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.75" strokeLinecap="round" aria-hidden="true" focusable="false">
      <line className="b-top" x1="4" y1="6" x2="20" y2="6" />
      <line className="b-mid" x1="4" y1="12" x2="20" y2="12" />
      <line className="b-bot" x1="4" y1="18" x2="20" y2="18" />
    </svg>
  );
}

const FOCUSABLE = 'a[href], button:not([disabled])';
const subscribeNoop = () => () => {};

export default function HeroMenu({ nav, meta, labels, monogram }) {
  // true only on the client, so the portal renders after hydration
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const panelId = useId();
  const buttonRef = useRef(null);
  const overlayRef = useRef(null);
  const tlRef = useRef(null);
  const afterClose = useRef(null);

  const lockPage = (locked) => {
    document.documentElement.style.overflow = locked ? 'hidden' : '';
    document.querySelectorAll('body > *:not(.menu-overlay)').forEach((el) => {
      if (el.contains(overlayRef.current)) return;
      el.inert = locked;
    });
  };

  const openMenu = () => {
    const overlay = overlayRef.current;
    const r = buttonRef.current.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    overlay.querySelector('.menu-overlay__bar').style.top = `${Math.max(r.top - 0, 0)}px`;

    tlRef.current?.kill();
    const tl = gsap.timeline({
      paused: true,
      onReverseComplete: () => {
        gsap.set(overlay, { visibility: 'hidden' });
        lockPage(false);
        const next = afterClose.current;
        afterClose.current = null;
        if (next) next();
        else buttonRef.current?.focus();
      },
    });
    tl.set(overlay, { visibility: 'visible' })
      .fromTo(
        overlay,
        { clipPath: `circle(0px at ${x}px ${y}px)` },
        { clipPath: `circle(${radius}px at ${x}px ${y}px)`, duration: 0.9, ease: EASE_IN_OUT },
      )
      .fromTo(overlay.querySelector('.b-top'), { y: 0, rotation: 0 }, { y: 6, rotation: 45, svgOrigin: '12 6', duration: 0.5, ease: EASE_OUT }, 0.3)
      .fromTo(overlay.querySelector('.b-bot'), { y: 0, rotation: 0 }, { y: -6, rotation: -45, svgOrigin: '12 18', duration: 0.5, ease: EASE_OUT }, 0.3)
      .fromTo(overlay.querySelector('.b-mid'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2 }, 0.3)
      .fromTo(overlay.querySelectorAll('.menu-overlay__inner'), { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: EASE_OUT, stagger: 0.07 }, 0.4)
      .fromTo(overlay.querySelectorAll('.menu-overlay__num'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, stagger: 0.07 }, 0.6)
      .fromTo(overlay.querySelector('.menu-overlay__foot'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: EASE_OUT }, 0.7);
    tlRef.current = tl;

    lockPage(true);
    setOpen(true);
    gsap.set(overlay, { visibility: 'visible' });
    if (prefersReducedMotion()) tl.timeScale(1).progress(1);
    else tl.timeScale(1).play(0);
    requestAnimationFrame(() => overlay.querySelector('.menu-overlay__links a')?.focus({ preventScroll: true }));
  };

  const close = useCallback((next) => {
    const tl = tlRef.current;
    if (!tl) return;
    afterClose.current = typeof next === 'function' ? next : null;
    setOpen(false);
    if (prefersReducedMotion()) {
      tl.progress(0);
      tl.eventCallback('onReverseComplete')?.();
    } else {
      tl.timeScale(2.4).reverse();
    }
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab') return;
      const items = [...overlayRef.current.querySelectorAll(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, close]);

  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  useEffect(() => () => lockPage(false), []);

  const goTo = (e, href) => {
    e.preventDefault();
    close(() => {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      window.history.pushState(null, '', href);
      target?.querySelector('h2, h3, a')?.focus?.({ preventScroll: true });
    });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(meta.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${meta.email}`;
    }
  };

  const overlay = (
    <div
      ref={overlayRef}
      id={panelId}
      className="menu-overlay theme-dark"
      role="dialog"
      aria-modal="true"
      aria-label={labels.label}
      aria-hidden={!open}
    >
      <div className="menu-overlay__bar">
        <span className="menu-overlay__mono" aria-hidden="true">{monogram}</span>
        <button type="button" className="menu-overlay__close" aria-label={labels.close} onClick={() => close()}>
          <BurgerGlyph />
        </button>
      </div>
      <nav aria-label={labels.label}>
        <ol className="menu-overlay__links">
          {nav.map((item, i) => (
            <li key={item.href}>
              <a className="link" href={item.href} onClick={(e) => goTo(e, item.href)}>
                <span className="menu-overlay__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="line-mask">
                  <span className="menu-overlay__inner">{item.label}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="menu-overlay__foot">
        <div className="menu-overlay__email">
          <a className="link" href={`mailto:${meta.email}`}>{meta.email}</a>
          <button type="button" className="menu-overlay__copy" onClick={copyEmail} aria-label={`Copy email address ${meta.email}`}>
            <Icon name={copied ? 'check' : 'copy'} size={16} />
            {copied ? labels.copied : labels.copy}
          </button>
        </div>
        <span className="sr-only" aria-live="polite">{copied ? labels.copied : ''}</span>
        <div className="menu-overlay__meta">
          <a className="link with-icon" href={meta.linkedin} target="_blank" rel="noopener noreferrer">
            {labels.linkedin}
            <Icon name="arrow-up-right" />
          </a>
          <span>{meta.location}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="menu">
      <button
        ref={buttonRef}
        type="button"
        className="menu__button"
        aria-label={labels.open}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={openMenu}
      >
        <BurgerGlyph />
      </button>
      {mounted ? createPortal(overlay, document.body) : null}
    </div>
  );
}
