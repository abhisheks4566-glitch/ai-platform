import type { Metadata, Viewport } from 'next';
import { Sora, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sora',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-mono',
  display: 'swap',
});

const siteUrl = 'https://pipelyne.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Pipelyne — AI-driven data automation for engineering teams',
    template: '%s · Pipelyne',
  },
  description:
    'Pipelyne ingests, scores, and routes your event data through AI-driven pipelines with sub-40ms inference, adaptive backpressure, and full lineage tracing.',
  keywords: [
    'AI data automation',
    'data pipeline platform',
    'event streaming',
    'AI inference engine',
    'data orchestration',
  ],
  authors: [{ name: 'Pipelyne' }],
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Pipelyne',
    title: 'Pipelyne — AI-driven data automation for engineering teams',
    description:
      'Ingest, score, and route event data through AI-driven pipelines with sub-40ms inference and full lineage tracing.',
    images: [
      {
        url: '/og-cover.svg',
        width: 1200,
        height: 630,
        alt: 'Pipelyne — AI-driven data automation platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pipelyne — AI-driven data automation for engineering teams',
    description:
      'Ingest, score, and route event data through AI-driven pipelines with sub-40ms inference and full lineage tracing.',
    images: ['/og-cover.svg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B0F14',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Pipelyne',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description:
    'AI-driven data automation platform for ingesting, scoring, and routing event data through configurable pipelines.',
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'USD',
    lowPrice: '49',
    highPrice: '499',
    offerCount: '3',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sora.variable} ${plexMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
