import { redirect } from 'next/navigation'
import { ADMIN_BASE } from '@/lib/admin-path'

export default function AdminIndexPage() {
  redirect(`${ADMIN_BASE}/dashboard`)
}
