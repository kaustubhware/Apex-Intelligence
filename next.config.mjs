import { fileURLToPath } from 'node:url';

// Where the local preview keeps clients added at /admin, wherever the server was started from.
process.env.LOCAL_DATA_DIR = fileURLToPath(new URL('./.local-data', import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  // Addresses from the earlier software site, so old links do not break.
  async redirects() {
    const old = ['web-development', 'enterprise-apps', 'erp-systems', 'machine-learning', 'data-analytics', 'cloud-devops', 'maintenance-amc'];
    return [
      { source: '/:path*', has: [{ type: 'host', value: 'www.skyvolttechnologies.com' }], destination: 'https://skyvolttechnologies.com/:path*', permanent: true },
      { source: `/services/:slug(${old.join('|')})`, destination: '/services', permanent: false },
      { source: '/products/:path*', destination: '/services', permanent: false },
      { source: '/insights/:path*', destination: '/faq', permanent: false },
    ];
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
