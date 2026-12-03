import { Inter_Tight } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import content from '@/content/home.json';
import Preloader from '@/components/motion/Preloader';
import PageTransition from '@/components/motion/PageTransition';
import './globals.css';

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '500', '600', '800'],
  display: 'swap',
  variable: '--font-inter-tight',
});

const { meta, hero } = content;

// Runs before first paint:
// - adds .js so CSS can pre-hide what GSAP animates in
// - shows the preloader once per session (never with reduced motion)
// - a reload always starts at the top (the browser would otherwise restore the old
//   scroll position mid-page); a shared link with #section still opens at that section
const BOOT_SCRIPT = `(function(){var h=document.documentElement;h.classList.add('js');
try{if(!sessionStorage.getItem('jo-preloaded')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){h.dataset.preload='1';h.dataset.cover='on';}}catch(e){}
try{if('scrollRestoration' in history)history.scrollRestoration='manual';
var n=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];
if(n&&n.type==='reload'&&location.hash)history.replaceState(null,'',location.pathname+location.search);
if(!location.hash){var top=function(){window.scrollTo({top:0,left:0,behavior:'instant'});};top();
document.addEventListener('DOMContentLoaded',top,{once:true});}
else{window.addEventListener('load',function(){var t=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(t)t.scrollIntoView({behavior:'instant',block:'start'});},{once:true});}}catch(e){}})();`;

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: meta.title,
  description: meta.description,
  openGraph: {
    type: 'website',
    title: meta.title,
    description: meta.description,
    siteName: meta.name,
    images: [{ url: meta.ogImage.src, width: meta.ogImage.width, height: meta.ogImage.height, alt: hero.image.alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: meta.title,
    description: meta.description,
    images: [meta.ogImage.src],
  },
  icons: { icon: '/favicon.svg' },
};

export const viewport = {
  themeColor: '#efefec',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={interTight.variable} suppressHydrationWarning>
      <head>
        {/* Runs before first paint: lets CSS pre-hide animated elements, and shows the
            preloader once per browser session (never with reduced motion). */}
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body>
        <PageTransition>{children}</PageTransition>
        <Preloader lines={hero.nameLines} caption={content.ui.preloaderCaption} />
        <Analytics />
      </body>
    </html>
  );
}
