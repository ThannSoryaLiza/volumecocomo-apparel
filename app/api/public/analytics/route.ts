import { NextResponse } from 'next/server'
import { getDb } from '@/lib/db'

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { path?: string; referrer?: string }
    const visitPath = (body.path || '/').slice(0, 200)
    if (visitPath.startsWith('/admin') || visitPath.startsWith('/api')) {
      return NextResponse.json({ ok: true })
    }
    const now = new Date()
    const iso = now.toISOString()
    const visitDate = iso.slice(0, 10)
    const userAgent = (req.headers.get('user-agent') || '').slice(0, 250)

    const db = getDb()
    db.prepare(
      'INSERT INTO page_visits (path, referrer, user_agent, visit_date, created_at) VALUES (?, ?, ?, ?, ?)',
    ).run(visitPath, (body.referrer || '').slice(0, 250), userAgent, visitDate, iso)

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
