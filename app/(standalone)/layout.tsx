import type { Metadata, Viewport } from 'next';
import { connection } from 'next/server';
import type { ReactNode } from 'react';
import '@/styles/fonts.css';

/* Root layout for pages that stand alone, outside the site chrome (invite / password
   set-up). Moving between root layouts is a full page load, so their styles stay apart.

   Rendered per request: Next.js only stamps the CSP nonce onto its scripts during a
   request, and a prerendered page's scripts would be blocked by the policy. */

export const metadata: Metadata = { robots: { index: false, follow: false } };
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default async function StandaloneLayout({ children }: { children: ReactNode }) {
  await connection();
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/assets/img/logo.png" />
      </head>
      <body>{children}</body>
    </html>
  );
}
