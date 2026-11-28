'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';

export default function HeroMenu({ nav, meta, labels }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const panelId = useId();
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const panelRef = useRef(null);

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    panelRef.current?.querySelector('a, button')?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    const onPointer = (e) => {
      if (!rootRef.current?.contains(e.target)) close(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open, close]);

  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(meta.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${meta.email}`;
    }
  };

  return (
    <div className="menu" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="menu__button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      </button>
      <div
        id={panelId}
        ref={panelRef}
        className="menu__panel"
        data-open={open}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Sections">
          <ul className="menu__links">
            {nav.map((item) => (
              <li key={item.href}>
                <a className="link" href={item.href} onClick={() => close(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu__email">
          <a className="link" href={`mailto:${meta.email}`}>{meta.email}</a>
          <button type="button" className="menu__copy" onClick={copyEmail} aria-label={`Copy email address ${meta.email}`}>
            {copied ? labels.copied : labels.copy}
          </button>
        </div>
        <span className="sr-only" aria-live="polite">{copied ? labels.copied : ''}</span>
        <a className="menu__social link" href={meta.linkedin} target="_blank" rel="noopener noreferrer">
          {labels.linkedin}
        </a>
      </div>
    </div>
  );
}
