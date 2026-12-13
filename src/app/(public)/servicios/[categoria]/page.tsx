import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ChevronRight, Clock, MapPin } from 'lucide-react'
import { createPublicClient } from '@/lib/supabase/public'
import { formatCLP } from '@/lib/utils'
import BrandMark from '@/components/ui/BrandMark'
import JsonLd from '@/components/seo/JsonLd'
import ServiceImageCarousel from '../ServiceImageCarousel'
import {
  BUSINESS,
  SITE_URL,
  categoryToUrlSlug,
  getCategorySeo,
  urlSlugToCategory,
} from '@/lib/seo/site'
import { buildBreadcrumbSchema, buildCategoryCatalogSchema } from '@/lib/seo/schemas'

export const revalidate = 300

const CATEGORY_STYLES: Record<string, { pill: string; dot: string }> = {
  manicure: { pill: 'bg-[var(--color-primary-light)]/40 text-[var(--color-primary-dark)]', dot: 'bg-[var(--color-primary)]' },
  pedicure: { pill: 'bg-[var(--color-lavanda)]/30 text-purple-700',                         dot: 'bg-[var(--color-lavanda-dark)]' },
  nail_art: { pill: 'bg-pink-100 text-pink-700',                                            dot: 'bg-pink-400' },
  gel:      { pill: 'bg-amber-100 text-amber-700',                                          dot: 'bg-amber-400' },
  acrilico: { pill: 'bg-blue-100 text-blue-600',                                            dot: 'bg-blue-400' },
  otros:    { pill: 'bg-[var(--color-cream)] text-[var(--color-ink-secondary)]',            dot: 'bg-[var(--color-ink-muted)]' },
}

export async function generateStaticParams() {
  try {
    const supabase = createPublicClient()
    const { data } = await supabase
      .from('services')
      .select('category')
      .eq('is_active', true)

    const slugs = Array.from(new Set((data ?? []).map(s => s.category).filter(Boolean)))
    return slugs.map(slug => ({ categoria: categoryToUrlSlug(slug) }))
  } catch {
    return []
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string }>
}): Promise<Metadata> {
  const { categoria } = await params
  const dbSlug = urlSlugToCategory(categoria)
  const supabase = createPublicClient()

  const { data: cat } = await supabase
    .from('service_categories')
    .select('slug, label')
    .eq('slug', dbSlug)
    .maybeSingle()

  if (!cat) {
    return { title: 'Categoría no encontrada', robots: { index: false, follow: false } }
  }

  const seo = getCategorySeo(cat.slug, cat.label)
  const canonicalPath = `/servicios/${seo.urlSlug}`

  return {
    title: seo.seoTitle,
    description: seo.seoDescription,
    keywords: seo.keywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${seo.seoTitle} · ${BUSINESS.name}`,
      description: seo.seoDescription,
      url: `${SITE_URL}${canonicalPath}`,
      locale: 'es_CL',
      type: 'website',
      images: [{ url: '/og.png', width: 1200, height: 630, alt: seo.headline }],
    },
  }
}

export default async function CategoriaServiciosPage({
  params,
}: {
  params: Promise<{ categoria: string }>
}) {
  const { categoria } = await params
  const dbSlug = urlSlugToCategory(categoria)
  const supabase = createPublicClient()

  const [{ data: cat }, { data: services }, { data: allCategories }] = await Promise.all([
    supabase
      .from('service_categories')
      .select('slug, label')
      .eq('slug', dbSlug)
      .maybeSingle(),
    supabase
      .from('services')
      .select('id, name, description, category, duration_minutes, price')
      .eq('is_active', true)
      .eq('category', dbSlug)
      .order('price', { ascending: true }),
    supabase
      .from('service_categories')
      .select('slug, label')
      .order('display_order'),
  ])

  if (!cat || !services || services.length === 0) {
    notFound()
  }

  const serviceIds = services.map(s => s.id)
  const { data: allImages } = await supabase
    .from('service_images')
    .select('id, service_id, url, display_order')
    .in('service_id', serviceIds)
    .order('display_order')

  const imagesByService = (allImages ?? []).reduce<
    Record<string, { id: string; url: string; display_order: number }[]>
  >((acc, img) => {
    if (!acc[img.service_id]) acc[img.service_id] = []
    acc[img.service_id]!.push({ id: img.id, url: img.url, display_order: img.display_order })
    return acc
  }, {})

  const seo = getCategorySeo(cat.slug, cat.label)
  const styles = CATEGORY_STYLES[cat.slug] ?? {
    pill: 'bg-[var(--color-cream)] text-[var(--color-ink-secondary)]',
    dot: 'bg-[var(--color-primary)]',
  }

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Inicio', url: SITE_URL },
    { name: 'Servicios', url: `${SITE_URL}/servicios` },
    { name: cat.label, url: `${SITE_URL}/servicios/${seo.urlSlug}` },
  ])
  const catalogSchema = buildCategoryCatalogSchema(seo, services)

  const otherCategories = (allCategories ?? []).filter(c => c.slug !== cat.slug)

  return (
    <div className="min-h-screen bg-[var(--color-cream)] selection:bg-[var(--color-primary-light)]">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={catalogSchema} />

      {/* ── Nav ── */}
      <nav className="sticky top-0 z-50 bg-[var(--color-cream)]/90 backdrop-blur-xl border-b border-[var(--color-border-soft)]">
        <div className="max-w-4xl mx-auto px-5 h-14 flex items-center justify-between">
          <Link
            href="/servicios"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-navy)] hover:text-[var(--color-primary-dark)] transition-colors group"
          >
            <ArrowLeft size={15} strokeWidth={2} className="group-hover:-translate-x-0.5 transition-transform" />
            Todos los servicios
          </Link>
          <Link
            href="/reservar"
            className="px-5 py-2 bg-[var(--color-navy)] text-white text-sm font-semibold rounded-full hover:bg-[var(--color-navy-light)] hover:scale-105 active:scale-95 transition-all shadow-sm"
          >
            Reservar cita
          </Link>
        </div>
      </nav>

      {/* ── Header ── */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[var(--color-primary-light)]/20 via-[var(--color-cream)] to-[var(--color-lavanda)]/15 border-b border-[var(--color-border-soft)]">
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[var(--color-primary)]/10 blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-5 py-10 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--color-ink-tertiary)] mb-4">
            <Link href="/" className="hover:text-[var(--color-navy)] transition-colors">Inicio</Link>
            <ChevronRight size={12} />
            <Link href="/servicios" className="hover:text-[var(--color-navy)] transition-colors">Servicios</Link>
            <ChevronRight size={12} />
            <span className="font-semibold text-[var(--color-navy)]">{cat.label}</span>
          </nav>

          <div className="flex items-center gap-2 mb-2">
            <BrandMark size={28} />
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-primary-dark)]">
              {BUSINESS.name}
            </p>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-[var(--color-navy)] tracking-tight mb-3">
            {seo.headline}
          </h1>
          <p className="text-sm text-[var(--color-ink-secondary)] font-medium max-w-2xl leading-relaxed mb-4">
            {seo.intro}
          </p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/85 border border-[var(--color-border)] rounded-full text-xs font-semibold text-[var(--color-ink-secondary)]">
            <MapPin size={12} className="text-[var(--color-primary-dark)]" />
            {BUSINESS.locationShort}
          </div>
        </div>
      </header>

      {/* ── Servicios de la categoría ── */}
      <main className="max-w-4xl mx-auto px-5 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {services.map(svc => (
            <article
              key={svc.id}
              className="flex flex-col bg-white rounded-2xl border border-[var(--color-border)] overflow-hidden hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-raised)] hover:-translate-y-1 transition-[transform,border-color,box-shadow] duration-300"
            >
              <ServiceImageCarousel
                images={imagesByService[svc.id] ?? []}
                serviceName={`${svc.name} en Santiago Centro`}
              />

              <div className="p-5 flex flex-col flex-1">
                <span className={`self-start text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full mb-2.5 ${styles.pill}`}>
                  {cat.label}
                </span>

                <h2 className="font-display font-bold text-base text-[var(--color-navy)] leading-snug mb-1.5">
                  {svc.name}
                </h2>

                {svc.description && (
                  <p className="text-xs text-[var(--color-ink-secondary)] leading-relaxed mb-4 flex-1">
                    {svc.description}
                  </p>
                )}

                <div className="flex items-center justify-between pt-3.5 border-t border-[var(--color-border-soft)] mt-auto">
                  <div>
                    <p className="font-display text-lg font-bold text-[var(--color-navy)]">
                      {formatCLP(svc.price)}
                    </p>
                    <p className="flex items-center gap-1 text-[11px] text-[var(--color-ink-tertiary)] font-medium">
                      <Clock size={11} />
                      {svc.duration_minutes} min
                    </p>
                  </div>
                  <Link
                    href={`/reservar?service=${svc.id}`}
                    className="px-4 py-2 bg-[var(--color-navy)] text-white text-xs font-semibold rounded-full hover:bg-[var(--color-navy-light)] transition-colors"
                  >
                    Reservar
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ── Otras categorías (enlazado interno SEO) ── */}
        {otherCategories.length > 0 && (
          <section className="mt-14 pt-8 border-t border-[var(--color-border-soft)]">
            <h2 className="font-display text-lg font-bold text-[var(--color-navy)] mb-4">
              Otros servicios en {BUSINESS.name}
            </h2>
            <div className="flex flex-wrap gap-2">
              {otherCategories.map(other => (
                <Link
                  key={other.slug}
                  href={`/servicios/${categoryToUrlSlug(other.slug)}`}
                  className="px-4 py-2 text-xs font-semibold rounded-full bg-white border border-[var(--color-border)] text-[var(--color-ink-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-navy)] transition-colors"
                >
                  {other.label} en Santiago Centro
                </Link>
              ))}
              <Link
                href="/servicios"
                className="px-4 py-2 text-xs font-semibold rounded-full bg-[var(--color-primary-light)]/35 text-[var(--color-primary-dark)] hover:bg-[var(--color-primary-light)]/60 transition-colors"
              >
                Ver catálogo completo →
              </Link>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
