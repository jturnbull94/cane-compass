import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://cane-compass.co.uk';
  const now = new Date();

  const pages = [
    '',
    '/shop',
    '/quiz',
    '/cocktails',
    '/about',
    '/compass-club',
    '/delivery',
    '/contact',
  ];

  const rums = [
    'appleton-signature',
    'appleton-8yo-reserve',
    'appleton-12yo-rare-casks',
    'worthy-park-select',
    'worthy-park-109',
    'hampden-8yo',
    'wray-and-nephew-white-overproof',
    'mount-gay-eclipse',
    'mount-gay-black-barrel',
    'el-dorado-8yo',
    'el-dorado-12yo',
    'angostura-1919',
    'chairmans-reserve-spiced-rum',
    'planteray-3-stars',
  ];

  return [
    ...pages.map((p) => ({
      url: `${base}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: p === '' ? 1 : 0.8,
    })),
    ...rums.map((slug) => ({
      url: `${base}/shop/${slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
  ];
}