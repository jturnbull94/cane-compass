import type { MetadataRoute } from 'next'
import { supabase } from '../../lib/supabase'

const SITE = 'https://www.cane-compass.co.uk'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE}/shop`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE}/guides`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE}/guides/barbados-rum`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/guides/guyanese-rum`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/guides/jamaican-rum`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/quiz`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE}/compare`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE}/cocktails`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE}/journal`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE}/about`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/delivery`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/contact`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE}/terms`, changeFrequency: 'yearly', priority: 0.3 },
  ]

  const { data: rums, error } = await supabase
    .from('rums')
    .select('slug, created_at, is_active')
    .eq('is_active', true)

  if (error) {
    console.error('Sitemap rums query failed:', error.message, error.code, error.details)
  }
  console.log('Sitemap rums found:', rums?.length ?? 0)

  const productPages: MetadataRoute.Sitemap = (rums || []).map((rum) => ({
    url: `${SITE}/shop/${rum.slug}`,
    lastModified: rum.created_at ? new Date(rum.created_at) : undefined,
    changeFrequency: 'weekly',
    priority: 0.9,
  }))

  return [...staticPages, ...productPages]
}