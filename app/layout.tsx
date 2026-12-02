import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

// Set this to the deployed domain once the site is published, so Open Graph URLs are absolute.
const siteUrl = 'http://localhost:3000';
const title = 'Nikhil Reddy Chittepu | Software Developer and Full-Stack Developer';
const description =
  'Portfolio of Nikhil Reddy Chittepu, a B.Tech Information Technology student (2027) in Hyderabad building full-stack web applications with React, Next.js, TypeScript, Node.js and databases.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: '%s | Nikhil Reddy',
  },
  description,
  keywords: [
    'Nikhil Reddy Chittepu',
    'Software Developer',
    'Full-Stack Developer',
    'Frontend Developer',
    'Backend Developer',
    'React',
    'Next.js',
    'TypeScript',
    'Hyderabad',
  ],
  authors: [{ name: 'Nikhil Reddy Chittepu' }],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: 'Nikhil Reddy',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#050608',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-svh bg-ink font-sans text-silver antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-amber-accent focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
