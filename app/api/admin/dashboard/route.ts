import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth'
import { getDb } from '@/lib/db'

export async function GET() {
  const auth = await requireAdmin('dashboard', 'view')
  if (auth.errorResponse) return auth.errorResponse

  const db = getDb()

  const totalVisitors = (db.prepare('SELECT COUNT(*) as c FROM page_visits').get() as { c: number }).c
  const totalInquiries = (db.prepare('SELECT COUNT(*) as c FROM inquiries').get() as { c: number }).c
  const publishedProducts = (
    db.prepare("SELECT COUNT(*) as c FROM products WHERE status = 'Published'").get() as { c: number }
  ).c
  const trackedShipments = (db.prepare('SELECT COUNT(*) as c FROM shipments').get() as { c: number }).c

  // Build last 14 days visitor series from real page_visits
  const visitRows = db
    .prepare(
      `SELECT visit_date, COUNT(*) as visits
       FROM page_visits
       WHERE visit_date >= date('now', '-13 days')
       GROUP BY visit_date
       ORDER BY visit_date ASC`,
    )
    .all() as { visit_date: string; visits: number }[]

  const visitMap = new Map(visitRows.map((r) => [r.visit_date, r.visits]))
  const visitorSeries: { date: string; label: string; visits: number }[] = []
  for (let i = 13; i >= 0; i--) {
    const d = new Date()
    d.setUTCDate(d.getUTCDate() - i)
    const isoDate = d.toISOString().slice(0, 10)
    const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
    visitorSeries.push({ date: isoDate, label, visits: visitMap.get(isoDate) || 0 })
  }

  const recentInquiries = db
    .prepare('SELECT id, name, company, email, status, created_at FROM inquiries ORDER BY id DESC LIMIT 5')
    .all()

  const latestShipments = db
    .prepare(
      `SELECT id, tracking_number, carrier_name, destination, status, last_location, last_event_at, last_synced_at
       FROM shipments ORDER BY updated_at DESC LIMIT 5`,
    )
    .all()

  const recentActivities = db
    .prepare(
      'SELECT id, user_name, user_role, action, module, summary, created_at FROM activity_logs ORDER BY id DESC LIMIT 8',
    )
    .all()

  return NextResponse.json({
    stats: {
      totalVisitors,
      totalInquiries,
      publishedProducts,
      trackedShipments,
    },
    visitorSeries,
    recentInquiries,
    latestShipments,
    recentActivities,
  })
}
