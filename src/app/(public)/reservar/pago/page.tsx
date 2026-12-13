import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pago de reserva',
  robots: { index: false, follow: false },
}

export default function PagoPage() {
  return <div className="p-8 font-display text-2xl text-[var(--color-navy)]">Paso 4 — Pago</div>;
}
