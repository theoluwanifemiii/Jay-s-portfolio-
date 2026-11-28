'use client';

import Link from 'next/link';
import { usePageTransition } from './PageTransition';

/** next/link that plays the page transition. Modified clicks (new tab etc.) behave normally. */
export default function TransitionLink({ href, label, onClick, ...rest }) {
  const transition = usePageTransition();
  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || !transition) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        transition.navigate(href, label);
      }}
    />
  );
}
