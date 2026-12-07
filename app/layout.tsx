import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import Reveal from '@/components/Reveal';
import { SITE_URL } from '@/lib/nav';
import './styles/modern.css';
import './styles/article.css';
import './styles/legal.css';
import './styles/a11y.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Rankine Innovation Lab — Intelligence for a Liveable Future',
  icons: { icon: '/Images/rankine_logo.svg' },
  openGraph: { siteName: 'Rankine Innovation Lab', type: 'website' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300..800&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Reveal />
      </body>
    </html>
  );
}
