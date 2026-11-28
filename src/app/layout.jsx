import { Inter_Tight } from 'next/font/google';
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

const BOOT_SCRIPT = `(function(){var h=document.documentElement;h.classList.add('js');try{if(!sessionStorage.getItem('jo-preloaded')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){h.dataset.preload='1';h.dataset.cover='on';}}catch(e){}})();`;

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: meta.title,
  description: meta.description,
  openGraph: {
    type: 'website',
    title: meta.title,
    description: meta.description,
    siteName: meta.name,
    images: [{ url: hero.image.src, width: 1197, height: 1400, alt: hero.image.alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: meta.title,
    description: meta.description,
    images: [hero.image.src],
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
      </body>
    </html>
  );
}
