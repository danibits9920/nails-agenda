import type { MetadataRoute } from 'next'
import { createPublicClient } from '@/lib/supabase/public'
import { SITE_URL, categoryToUrlSlug } from '@/lib/seo/site'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const baseRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/servicios`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/reservar`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
  ]

  try {
    const supabase = createPublicClient()
    const { data: activeServices } = await supabase
      .from('services')
      .select('category')
      .eq('is_active', true)

    const activeCategorySlugs = Array.from(
      new Set((activeServices ?? []).map(s => s.category).filter(Boolean))
    )

    const categoryRoutes: MetadataRoute.Sitemap = activeCategorySlugs.map(slug => ({
      url: `${SITE_URL}/servicios/${categoryToUrlSlug(slug)}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    }))

    return [...baseRoutes, ...categoryRoutes]
  } catch {
    return baseRoutes
  }
}
