import { BUSINESS, SITE_URL, type CategorySeoInfo, type FaqItem } from './site'

const SCHEMA_DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const

export interface PublicServiceForSeo {
  id: string
  name: string
  description: string | null
  category: string
  duration_minutes: number
  price: number
}

export interface BusinessHourForSeo {
  day_of_week: number
  start_time_1: string
  end_time_1: string
  start_time_2: string | null
  end_time_2: string | null
  is_active: boolean
}

const hhmm = (t: string) => t.slice(0, 5)

export function buildOpeningHoursSpec(hours: BusinessHourForSeo[]) {
  const specs: Record<string, unknown>[] = []
  for (const h of hours) {
    if (!h.is_active) continue
    const day = SCHEMA_DAYS[h.day_of_week]
    if (!day) continue
    if (h.start_time_1 && h.end_time_1) {
      specs.push({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: day,
        opens: hhmm(h.start_time_1),
        closes: hhmm(h.end_time_1),
      })
    }
    if (h.start_time_2 && h.end_time_2) {
      specs.push({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: day,
        opens: hhmm(h.start_time_2),
        closes: hhmm(h.end_time_2),
      })
    }
  }
  return specs
}

export function buildNailSalonSchema({
  services,
  hours,
}: {
  services: PublicServiceForSeo[]
  hours: BusinessHourForSeo[]
}) {
  const openingHoursSpecification = buildOpeningHoursSpec(hours)

  return {
    '@context': 'https://schema.org',
    '@type': 'NailSalon',
    '@id': `${SITE_URL}/#salon`,
    name: BUSINESS.name,
    url: SITE_URL,
    image: BUSINESS.image,
    logo: BUSINESS.logo,
    description:
      'Estudio de manicure, pedicure, uñas en gel, acrílico y nail art en Santiago Centro, a pasos de Metro Universidad de Chile. Reserva de horas online 24/7.',
    telephone: BUSINESS.phoneE164,
    priceRange: BUSINESS.priceRange,
    currenciesAccepted: BUSINESS.currency,
    paymentAccepted: 'Efectivo, Transferencia bancaria',
    sameAs: [BUSINESS.instagramUrl],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Sector Metro Universidad de Chile',
      addressLocality: BUSINESS.addressLocality,
      addressRegion: BUSINESS.addressRegion,
      addressCountry: BUSINESS.addressCountry,
    },
    areaServed: {
      '@type': 'City',
      name: 'Santiago',
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: 'Región Metropolitana de Santiago',
      },
    },
    ...(openingHoursSpecification.length > 0 ? { openingHoursSpecification } : {}),
    ...(services.length > 0
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Servicios de Nails Yurany',
            itemListElement: services.map(s => ({
              '@type': 'Offer',
              price: Math.round(Number(s.price)),
              priceCurrency: BUSINESS.currency,
              availability: 'https://schema.org/InStock',
              url: `${SITE_URL}/reservar?service=${s.id}`,
              itemOffered: {
                '@type': 'Service',
                name: s.name,
                ...(s.description ? { description: s.description } : {}),
              },
            })),
          },
        }
      : {}),
    potentialAction: {
      '@type': 'ReserveAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/reservar`,
        actionPlatform: [
          'https://schema.org/DesktopWebPlatform',
          'https://schema.org/MobileWebPlatform',
        ],
      },
      result: {
        '@type': 'Reservation',
        name: 'Reserva de cita en Nails Yurany',
      },
    },
  }
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function buildCategoryCatalogSchema(
  info: CategorySeoInfo,
  services: PublicServiceForSeo[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: info.seoTitle,
    description: info.seoDescription,
    url: `${SITE_URL}/servicios/${info.urlSlug}`,
    isPartOf: {
      '@type': 'WebSite',
      name: BUSINESS.name,
      url: SITE_URL,
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: services.length,
      itemListElement: services.map((s, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Service',
          name: s.name,
          ...(s.description ? { description: s.description } : {}),
          provider: {
            '@type': 'NailSalon',
            '@id': `${SITE_URL}/#salon`,
            name: BUSINESS.name,
          },
          areaServed: 'Santiago Centro, Chile',
          offers: {
            '@type': 'Offer',
            price: Math.round(Number(s.price)),
            priceCurrency: BUSINESS.currency,
            availability: 'https://schema.org/InStock',
            url: `${SITE_URL}/reservar?service=${s.id}`,
          },
        },
      })),
    },
  }
}
