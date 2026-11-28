import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Menu,
  Plus,
  X,
} from 'lucide-react';

// Lucide icons (https://lucide.dev), referenced by name from the content files.
const ICONS = {
  'arrow-down': ArrowDown,
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  'arrow-up': ArrowUp,
  'arrow-up-right': ArrowUpRight,
  check: Check,
  copy: Copy,
  menu: Menu,
  plus: Plus,
  x: X,
};

/** Decorative SVG icon. Sized to the surrounding text unless `size` is given. */
export default function Icon({ name, size = '1em', strokeWidth = 2, className = '' }) {
  const Glyph = ICONS[name];
  if (!Glyph) return null;
  return (
    <Glyph
      className={`icon ${className}`.trim()}
      width={size}
      height={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      focusable="false"
    />
  );
}
