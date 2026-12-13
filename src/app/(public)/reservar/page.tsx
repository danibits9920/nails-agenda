import type { Metadata } from 'next'
import { createPublicClient } from '@/lib/supabase/public'
import StepperHeader from '@/components/ui/StepperHeader'
import ServiceSelector from './ServiceSelector'
import { SITE_URL } from '@/lib/seo/site'

export const metadata: Metadata = {
  title: 'Reservar Hora Online — Santiago Centro (Metro U. de Chile)',
  description:
    'Agenda tu cita de manicure, pedicure, uñas en gel, acrílico o nail art online 24/7 con disponibilidad real en Nails Yurany, Santiago Centro.',
  alternates: {
    canonical: '/reservar',
  },
  openGraph: {
    title: 'Reservar Hora Online · Nails Yurany',
    description: 'Elige tu servicio, fecha y hora disponible al instante en Santiago Centro (Metro U. de Chile).',
    url: `${SITE_URL}/reservar`,
  },
}

export default async function ReservarPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service: selectedId } = await searchParams
  const supabase = createPublicClient()

  const [{ data: services }, { data: rawCategories }] = await Promise.all([
    supabase.from('services')
      .select('id, name, description, category, duration_minutes, price')
      .eq('is_active', true)
      .order('category')
      .order('name'),
    supabase.from('service_categories')
      .select('slug, label')
      .order('display_order'),
  ])

  const categories = rawCategories ?? []

  return (
    <div className="min-h-screen bg-[var(--color-cream)] selection:bg-[var(--color-primary-light)]">
      <StepperHeader current={1} />

      <div className="max-w-2xl mx-auto px-5 py-8">
        <div className="mb-8">
          <span className="inline-block px-3 py-1 bg-[var(--color-surface-container-low)] border border-[var(--color-border)] rounded-full text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--color-primary-dark)] mb-3">
            Paso 1 de 4
          </span>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-[var(--color-navy)] tracking-tight">
            ¿Qué servicio deseas?
          </h1>
          <p className="text-sm text-[var(--color-ink-secondary)] mt-1 font-medium">
            Selecciona el servicio para tu cita de belleza.
          </p>
        </div>

        <ServiceSelector services={services ?? []} initialSelectedId={selectedId} categories={categories} />
      </div>
    </div>
  )
}
