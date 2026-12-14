import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://cane-compass.co.uk';
  const now = new Date();

  const pages = [
    '',
    '/shop',
    '/quiz',
    '/compare',
    '/cocktails',
    '/journal',
    '/orders',
    '/basket',
  ];

  return pages.map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: p === '' ? 1 : 0.8,
  }));
}