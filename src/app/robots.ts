import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo/site'

const ADMIN_PATH = process.env.NEXT_PUBLIC_ADMIN_PATH ?? 'admin'

export default function robots(): MetadataRoute.Robots {
  const disallow = [
    '/admin/',
    '/login',
    '/mantenimiento',
    '/api/',
    '/reservar/horario',
    '/reservar/datos',
    '/reservar/pago',
    '/reservar/confirmacion',
    '/reservar/gestionar/',
  ]

  if (ADMIN_PATH !== 'admin') {
    disallow.push(`/${ADMIN_PATH}/`)
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
