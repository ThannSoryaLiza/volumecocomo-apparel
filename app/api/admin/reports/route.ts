import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth'
import { getDb } from '@/lib/db'

export async function GET() {
  const auth = await requireAdmin('reports', 'view')
  if (auth.errorResponse) return auth.errorResponse

  const db = getDb()

  const topPages = db
    .prepare('SELECT path, COUNT(*) as visits FROM page_visits GROUP BY path ORDER BY visits DESC LIMIT 10')
    .all()

  const inquiryByStatus = db
    .prepare('SELECT status, COUNT(*) as count FROM inquiries GROUP BY status ORDER BY count DESC')
    .all()

  const productsByCategory = db
    .prepare('SELECT category, COUNT(*) as count FROM products GROUP BY category ORDER BY count DESC')
    .all()

  const shipmentsByStatus = db
    .prepare('SELECT status, COUNT(*) as count FROM shipments GROUP BY status ORDER BY count DESC')
    .all()

  const totalVisits = (db.prepare('SELECT COUNT(*) as c FROM page_visits').get() as { c: number }).c
  const totalInquiries = (db.prepare('SELECT COUNT(*) as c FROM inquiries').get() as { c: number }).c
  const totalPartners = (db.prepare('SELECT COUNT(*) as c FROM business_partners').get() as { c: number }).c
  const totalMessages = (db.prepare('SELECT COUNT(*) as c FROM contact_messages').get() as { c: number }).c

  return NextResponse.json({
    totals: { totalVisits, totalInquiries, totalPartners, totalMessages },
    topPages,
    inquiryByStatus,
    productsByCategory,
    shipmentsByStatus,
  })
}
