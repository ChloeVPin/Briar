import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@briar-ui/react/styles.css';
import './globals.css';
import { Arrival } from '@/components/arrival';
import { Footer, Header } from '@/components/header';
import { brandColours } from '@/content/brand';
import { site } from '@/content/site';

/* The same file globals.css names. Both are served under a hash of its contents, so it is
   fetched once and kept. */
const allo = new URL('../assets/fonts/Allo-Basic.woff2', import.meta.url).href;

const title = `${site.name} · ${site.tagline.replace(/\.$/, '')}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.author.handle, url: site.author.url }],
  creator: site.author.handle,
  openGraph: { type: 'website', siteName: site.name, locale: 'en', title, description: site.description, url: '/' },
  twitter: { card: 'summary_large_image', creator: site.author.handle, title, description: site.description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: brandColours.paper },
    { media: '(prefers-color-scheme: dark)', color: brandColours.paperDark },
  ],
};

/* Applies a saved scheme before first paint, so the page never flashes the other one. */
const schemeScript = `try{var s=localStorage.getItem('briar-scheme');if(s==='light'||s==='dark')document.documentElement.style.colorScheme=s}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href={allo} as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: schemeScript }} />
      </head>
      <body>
        <div className="root">
          <Arrival />
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
