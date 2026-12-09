import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { headers } from 'next/headers';

import '@/styles/fonts.css';
import '@/styles/links.css';
import '@/styles/base.css';
import '@/styles/layout.css';
import '@/styles/sections.css';
import '@/styles/footer.css';
import '@/styles/navigation.css';
import '@/styles/tools.css';
import '@/styles/graphics.css';
import '@/styles/luxury.css';
import '@/styles/immersive.css';
import '@/styles/light-theme.css';
import '@/styles/responsive.css';
import '@/styles/nav-responsive.css';
import '@/styles/blog.css';
import '@/styles/forms-dynamic.css';
import '@/styles/ui-states.css';
import '@/styles/toast.css';
import '@/styles/service-visuals.css';
import '@/styles/hero-interactive.css';

import ContentHead from '@/components/content/ContentHead';
import ContentOverrides from '@/components/content/ContentOverrides';
import Analytics from '@/components/effects/Analytics';
import SiteEffects from '@/components/effects/SiteEffects';
import { BackToTop, WhatsAppBubble } from '@/components/layout/FloatingActions';
import Footer from '@/components/layout/Footer';
import MobileMenu from '@/components/layout/MobileMenu';
import Nav from '@/components/layout/Nav';
import Preloader from '@/components/layout/Preloader';
import MarketProvider from '@/components/market/MarketProvider';
import Ticker from '@/components/market/Ticker';
import DocViewer, { DocViewerProvider } from '@/components/overlays/DocViewer';
import Toaster from '@/components/overlays/Toaster';
import { SiteNavRoot } from '@/components/nav/SiteNav';
import JsonLd from '@/components/seo/JsonLd';
import { getSiteContent } from '@/lib/content';
import { ORGANIZATION_LD, WEBSITE_LD } from '@/lib/metadata';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: { index: true, follow: true },
  icons: { icon: { url: '/assets/img/favicon.png', type: 'image/png' }, apple: '/assets/img/favicon.png' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#05101E' };

/* Fonts are self-hosted (styles/fonts.css); preload the latin files the first screen uses. */
const FONT_PRELOADS = [
  '/assets/fonts/cormorant-garamond-co3bmX5slCNuHLi8bLeY9MK7whWMhyjYqXtK.woff2',
  '/assets/fonts/plus-jakarta-sans-LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko20yw.woff2',
];

/* Dark is the default theme; apply a saved "light" choice before first paint so there's no flash.
   On /admin, also hold the preloader (which otherwise lifts on a CSS timer, see immersive.css)
   for the editor's boot narrator. */
const THEME_INIT =
  `try{if(localStorage.getItem('re-theme')==='light')document.body.classList.add('light')}catch(e){}` +
  `if(location.pathname.indexOf('/admin')===0)document.body.classList.add('pl-hold')`;

/* Body order matters: the editor's saved keys for site chrome count elements from <body>
   (e.g. `site.body1-nav1-…`), so the chrome below keeps the original document order. */
export default async function SiteLayout({ children }: { children: ReactNode }) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const content = await getSiteContent();

  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/assets/img/page-title.webp" />
        {FONT_PRELOADS.map((href) => (
          <link key={href} rel="preload" as="font" type="font/woff2" href={href} crossOrigin="" />
        ))}
        <JsonLd data={ORGANIZATION_LD} />
        <JsonLd data={WEBSITE_LD} />
        <ContentHead content={content} />
      </head>
      <body suppressHydrationWarning>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <SiteNavRoot>
          <DocViewerProvider>
            <MarketProvider>
              <Preloader />
              <div id="scrollProg" />
              <DocViewer />
              <Nav />
              <MobileMenu />
              <Ticker />
              {children}
              <WhatsAppBubble />
              <BackToTop />
              <Footer />
              <Toaster />
              <ContentOverrides content={content} />
              <SiteEffects />
              <Analytics />
            </MarketProvider>
          </DocViewerProvider>
        </SiteNavRoot>
      </body>
    </html>
  );
}
