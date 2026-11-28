import { Inter_Tight } from 'next/font/google';
import content from '@/content/home.json';
import './globals.css';

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '500', '600', '800'],
  display: 'swap',
  variable: '--font-inter-tight',
});

const { meta, hero } = content;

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
        {/* Lets CSS hide hero elements before GSAP runs, only when JS is on. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
