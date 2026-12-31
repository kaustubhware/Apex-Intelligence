import type { MetadataRoute } from 'next';

import { gear } from '@/lib/equipment';
import { routes, siteConfig } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes = routes.map((route) => ({
    url: `${siteConfig.url}${route.path === '/' ? '' : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  // Derived from the same data that renders the pages, so a new service
  // is in the sitemap the moment it exists.
  const serviceRoutes = gear.map((g) => ({
    url: `${siteConfig.url}/services/${g.slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
