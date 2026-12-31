/**
 * Single source of truth for site-wide constants.
 *
 * Contact details in particular were duplicated across eight HTML files
 * before the migration; they now live here only.
 */

export const siteConfig = {
  name: 'Skyvolt',
  /**
   * Used to build canonical URLs, OpenGraph tags and the sitemap.
   * On Vercel this resolves automatically from the deployment URL;
   * set NEXT_PUBLIC_SITE_URL for a custom domain.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'https://skyvolttechnologies.com'),
  description:
    'Skyvolt supplies semiconductor test equipment, probe pins, socket cleaning, inspection machines and lab tools to chip makers and electronics labs in India.',
  locale: 'en_IN',
  founded: 2025,
} as const;

export const contact = {
  phoneDisplay: '+91 91453 10264',
  phoneHref: 'tel:+919145310264',
  whatsappNumber: '919145310264',
  whatsappHref: 'https://wa.me/919145310264',
  email: 'info@skyvolttechnologies.com',
  emailHref: 'mailto:info@skyvolttechnologies.com',
  addressLines: ['G-square Jatra Hotel', 'Nashik, Maharashtra'],
  city: 'Nashik',
  region: 'Maharashtra',
  country: 'India',
} as const;

/**
 * Routes included in the generated sitemap.
 *
 * Service detail pages are appended from lib/equipment.ts in
 * app/sitemap.ts so the two lists can never fall out of step.
 */
export const routes = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/process', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/faq', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.9, changeFrequency: 'monthly' },
] as const;
