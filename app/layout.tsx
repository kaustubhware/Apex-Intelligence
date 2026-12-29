import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, IBM_Plex_Mono } from 'next/font/google';
import { FaWhatsapp } from 'react-icons/fa';

import { JsonLd } from '@/components/Blocks';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { siteConfig, contact } from '@/lib/site';

import './globals.css';

/** Fonts are self-hosted by next/font, so visitors request nothing from Google. */
const sans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--sans', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--mono', display: 'swap' });

/** Applies the saved theme before the first paint. */
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('apexTheme')==='dark')d.classList.add('dark')}catch(e){}})()`;

export const viewport: Viewport = {
  themeColor: '#0B2026',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Web, ERP & ML Development — Nashik`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  icons: { icon: '/icon.svg' },
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    'web development Nashik',
    'ERP development India',
    'machine learning company Nashik',
    'custom software development',
    'data analytics dashboards',
    'cloud and DevOps services',
    'AMC software support',
    'ecommerce website development',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Web, ERP & ML Development — Nashik`,
    description: siteConfig.description,
    images: [
      {
        url: '/opengraph-image.svg',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — software studio in Nashik`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | Web, ERP & ML Development — Nashik`,
    description: siteConfig.description,
    images: ['/opengraph-image.svg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
  formatDetection: { telephone: true, email: true, address: true },
};

/** Organisation schema, so search engines get the NAP details verbatim. */
const organisationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  email: contact.email,
  telephone: contact.phoneDisplay,
  foundingDate: String(siteConfig.founded),
  address: {
    '@type': 'PostalAddress',
    streetAddress: contact.addressLines[0],
    addressLocality: contact.city,
    addressRegion: contact.region,
    addressCountry: 'IN',
  },
  areaServed: 'IN',
  serviceType: [
    'Web Development',
    'ERP Systems',
    'Machine Learning',
    'Data Analytics',
    'Cloud & DevOps',
    'Software Maintenance',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <JsonLd data={organisationSchema} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <a className="wa" href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><FaWhatsapp aria-hidden /></a>
      </body>
    </html>
  );
}
