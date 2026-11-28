'use client';

import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(CustomEase);

// One shared "expo out" curve so all motion on the site feels the same.
export const EASE_OUT = CustomEase.create('jo-out', '0.16, 1, 0.3, 1');
export const EASE_IN_OUT = CustomEase.create('jo-in-out', '0.76, 0, 0.24, 1');

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * While the preloader or a page transition covers the screen, <html data-cover="on"> is set.
 * Page intros wait for the cover to lift so they play in view.
 */
export function onIntro(callback) {
  const html = document.documentElement;
  if (html.dataset.cover === 'on') {
    const handler = () => callback();
    window.addEventListener('intro:ready', handler, { once: true });
    return () => window.removeEventListener('intro:ready', handler);
  }
  callback();
  return () => {};
}

export function releaseIntro() {
  delete document.documentElement.dataset.cover;
  window.dispatchEvent(new Event('intro:ready'));
}
