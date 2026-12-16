import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-config';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/favicon.ico', '/favicon-48x48.png', '/favicon-96x96.png', '/icon-192x192.png', '/icon-512x512.png', '/icon.svg'],
      },
      {
        userAgent: 'Googlebot-Image',
        allow: ['/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
