export const SITE_URL = (process.env.NEXT_PUBLIC_APP_URL ?? 'https://nailsyurany.com').replace(/\/$/, '')

export const BUSINESS = {
  name: 'Nails Yurany',
  phoneDisplay: '+56 9 3721 3638',
  phoneE164: '+56937213638',
  whatsappUrl: 'https://wa.me/56937213638',
  instagramHandle: '@nails_yurany',
  instagramUrl: 'https://www.instagram.com/nails_yurany/',
  locationShort: 'Santiago Centro · Metro U. de Chile',
  addressLocality: 'Santiago Centro',
  addressRegion: 'Región Metropolitana',
  addressCountry: 'CL',
  currency: 'CLP',
  priceRange: '$$',
  image: `${SITE_URL}/og.png`,
  logo: `${SITE_URL}/logo-yurany.png`,
} as const

export interface CategorySeoInfo {
  dbSlug: string
  urlSlug: string
  label: string
  seoTitle: string
  seoDescription: string
  headline: string
  intro: string
  keywords: string[]
}

const CATEGORY_SEO_MAP: Record<string, Omit<CategorySeoInfo, 'dbSlug' | 'urlSlug' | 'label'>> = {
  manicure: {
    seoTitle: 'Manicure en Santiago Centro (Metro U. de Chile)',
    seoDescription:
      'Manicure clásica y manicure semipermanente con gel UV/LED en Santiago Centro, a pasos de Metro U. de Chile. Revisa precios, duración y reserva online 24/7.',
    headline: 'Manicure en Santiago Centro',
    intro:
      'Servicios de manicure clásica y esmaltado semipermanente realizados con dedicación en nuestro estudio cerca de Metro U. de Chile. Elige tu servicio y toma hora online al instante.',
    keywords: [
      'manicure Santiago Centro',
      'manicure Metro U de Chile',
      'manicure semipermanente Santiago',
      'esmaltado permanente Santiago Centro',
      'manicurista Santiago Centro',
    ],
  },
  pedicure: {
    seoTitle: 'Pedicure en Santiago Centro (Metro U. de Chile)',
    seoDescription:
      'Pedicure clásica y pedicure semipermanente con tratamiento de cutículas en Santiago Centro, cerca de Metro U. de Chile. Reserva tu hora online 24/7.',
    headline: 'Pedicure en Santiago Centro',
    intro:
      'Cuidado completo para tus pies con pedicure clásica o esmaltado semipermanente en Santiago Centro (Metro U. de Chile). Disponibilidad real en línea.',
    keywords: [
      'pedicure Santiago Centro',
      'pedicure Metro U de Chile',
      'pedicure semipermanente Santiago',
      'cuidado de pies Santiago Centro',
    ],
  },
  gel: {
    seoTitle: 'Uñas en Gel en Santiago Centro (Metro U. de Chile)',
    seoDescription:
      'Extensión y relleno de uñas en gel UV con forma personalizada en Santiago Centro, cerca de Metro U. de Chile. Consulta precios y agenda online 24/7.',
    headline: 'Uñas en Gel en Santiago Centro',
    intro:
      'Extensiones y rellenos en gel UV adaptados a la forma y largo que prefieras, en Santiago Centro a pasos de Metro U. de Chile.',
    keywords: [
      'uñas en gel Santiago Centro',
      'uñas de gel Metro U de Chile',
      'extensión de uñas gel Santiago',
      'relleno gel UV Santiago Centro',
    ],
  },
  acrilico: {
    seoTitle: 'Uñas Acrílicas en Santiago Centro (Metro U. de Chile)',
    seoDescription:
      'Construcción y relleno de uñas acrílicas resistentes en Santiago Centro, a pasos de Metro U. de Chile. Revisa precios y reserva tu cita online 24/7.',
    headline: 'Uñas Acrílicas en Santiago Centro',
    intro:
      'Construcción y mantenimiento de uñas acrílicas con acabado prolijo y duradero en Santiago Centro (Metro U. de Chile). Agenda directo sin esperar respuesta.',
    keywords: [
      'uñas acrílicas Santiago Centro',
      'uñas acrilicas Metro U de Chile',
      'relleno uñas acrílicas Santiago',
      'salón uñas acrílicas Santiago Centro',
    ],
  },
  nail_art: {
    seoTitle: 'Nail Art y Diseños de Uñas en Santiago Centro',
    seoDescription:
      'Diseños de nail art básico y premium (flores, líneas finas, efecto cromo, pedrería) en Santiago Centro, Metro U. de Chile. Agenda online 24/7.',
    headline: 'Nail Art en Santiago Centro',
    intro:
      'Desde diseños minimalistas y líneas finas hasta pedrería y efecto cromo. Personaliza tus uñas en Santiago Centro, cerca de Metro U. de Chile.',
    keywords: [
      'nail art Santiago Centro',
      'diseño de uñas Santiago',
      'nail art Metro U de Chile',
      'uñas decoradas Santiago Centro',
    ],
  },
  otros: {
    seoTitle: 'Combos Mani + Pedi y Remoción en Santiago Centro',
    seoDescription:
      'Combo manicure + pedicure y remoción segura de gel o acrílico sin dañar tu uña natural en Santiago Centro (Metro U. de Chile). Reserva online.',
    headline: 'Combos y Remoción en Santiago Centro',
    intro:
      'Ahorra tiempo con combos de manicure y pedicure en una misma sesión o realiza una remoción segura de gel o acrílico en Santiago Centro.',
    keywords: [
      'combo manicure y pedicure Santiago Centro',
      'remoción de gel Santiago',
      'retiro de acrílico Santiago Centro',
    ],
  },
}

/** Convierte un slug de base de datos (ej. `nail_art`) en slug limpio para URL (`nail-art`). */
export function categoryToUrlSlug(dbSlug: string): string {
  return dbSlug.replace(/_/g, '-')
}

/** Convierte un slug de URL (`nail-art`) al slug esperado en base de datos (`nail_art`). */
export function urlSlugToCategory(urlSlug: string): string {
  return urlSlug.replace(/-/g, '_')
}

export function getCategorySeo(dbSlug: string, label: string): CategorySeoInfo {
  const urlSlug = categoryToUrlSlug(dbSlug)
  const preset = CATEGORY_SEO_MAP[dbSlug]
  if (preset) {
    return { dbSlug, urlSlug, label, ...preset }
  }
  return {
    dbSlug,
    urlSlug,
    label,
    seoTitle: `${label} en Santiago Centro (Metro U. de Chile)`,
    seoDescription: `Reserva ${label.toLowerCase()} con Yurany en Santiago Centro, cerca de Metro U. de Chile. Revisa precios, duración y disponibilidad real 24/7.`,
    headline: `${label} en Santiago Centro`,
    intro: `Servicios de ${label.toLowerCase()} en Santiago Centro (Metro U. de Chile). Consulta precios, duración y agenda tu hora online sin esperar respuesta.`,
    keywords: [`${label.toLowerCase()} Santiago Centro`, `${label.toLowerCase()} Metro U de Chile`, 'Nails Yurany'],
  }
}

export interface FaqItem {
  question: string
  answer: string
}

/**
 * Preguntas frecuentes 100 % basadas en hechos reales del servicio y del
 * sistema de reservas (sin afirmaciones ni métricas inventadas).
 */
export const HOME_FAQ: FaqItem[] = [
  {
    question: '¿Dónde atiende Nails Yurany?',
    answer:
      'Atendemos en estudio en Santiago Centro, a pasos de Metro Universidad de Chile (Línea 1 y Línea 3). Al confirmar tu cita recibes los detalles para llegar sin inconvenientes.',
  },
  {
    question: '¿Cómo puedo reservar una hora sin escribir por WhatsApp?',
    answer:
      'Desde la web eliges el servicio que deseas, seleccionas el día y una hora disponible en tiempo real según la duración exacta del servicio, ingresas tus datos y tu cita queda reservada al instante las 24 horas.',
  },
  {
    question: '¿Qué medios de pago aceptan?',
    answer:
      'Puedes pagar de forma presencial el día de tu cita o mediante transferencia bancaria (la cual se verifica directamente en el sistema).',
  },
  {
    question: '¿Puedo cambiar o cancelar mi cita si surge un imprevisto?',
    answer:
      'Sí. Al reservar recibes un enlace privado en tu confirmación y correo electrónico desde el cual puedes cancelar o reprogramar tu hora sin necesidad de escribir.',
  },
  {
    question: '¿Envían recordatorio antes de la cita?',
    answer:
      'Sí. Si dejas tu correo electrónico al reservar, recibes confirmación inmediata con botón para agregarla a Google Calendar o iPhone (.ics), y un recordatorio automático el día anterior.',
  },
]
