import { NextResponse } from 'next/server'
import { getClientIp, requireAdmin } from '@/lib/auth'
import { getDb, logActivity } from '@/lib/db'

export async function GET() {
  const auth = await requireAdmin('inquiries', 'view')
  if (auth.errorResponse) return auth.errorResponse

  const db = getDb()
  const rows = db.prepare('SELECT * FROM inquiries ORDER BY id DESC').all() as Array<Record<string, unknown>>
  const inquiries = rows.map((r) => ({
    ...r,
    categories: (() => {
      try {
        return JSON.parse(String(r.categories || '[]')) as string[]
      } catch {
        return []
      }
    })(),
    size_groups: (() => {
      try {
        return JSON.parse(String(r.size_groups || '[]')) as string[]
      } catch {
        return []
      }
    })(),
  }))
  return NextResponse.json({ inquiries })
}

export async function PATCH(req: Request) {
  const auth = await requireAdmin('inquiries', 'edit')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as { id?: number; status?: string; admin_notes?: string }
    if (!body.id) {
      return NextResponse.json({ error: 'Inquiry ID is required.' }, { status: 400 })
    }

    const allowed = ['New', 'In Progress', 'Replied', 'Closed']
    const status = allowed.includes(body.status || '') ? body.status : undefined
    const db = getDb()
    const existing = db.prepare('SELECT id, company, status FROM inquiries WHERE id = ?').get(body.id) as
      | { id: number; company: string; status: string }
      | undefined
    if (!existing) {
      return NextResponse.json({ error: 'Inquiry not found.' }, { status: 404 })
    }

    const now = new Date().toISOString()
    db.prepare('UPDATE inquiries SET status = ?, admin_notes = ?, updated_at = ? WHERE id = ?').run(
      status || existing.status,
      (body.admin_notes ?? '').trim(),
      now,
      body.id,
    )

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'UPDATE',
      module: 'inquiries',
      entityId: body.id,
      summary: `Updated inquiry from ${existing.company} to "${status || existing.status}"`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed to update inquiry.' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin('inquiries', 'delete')
  if (auth.errorResponse) return auth.errorResponse

  const url = new URL(req.url)
  const id = Number(url.searchParams.get('id'))
  if (!id) return NextResponse.json({ error: 'Inquiry ID is required.' }, { status: 400 })

  const db = getDb()
  const existing = db.prepare('SELECT company FROM inquiries WHERE id = ?').get(id) as
    | { company: string }
    | undefined
  if (!existing) return NextResponse.json({ error: 'Inquiry not found.' }, { status: 404 })

  db.prepare('DELETE FROM inquiries WHERE id = ?').run(id)
  logActivity({
    userId: auth.user.id,
    userName: auth.user.name,
    userRole: auth.user.roleName,
    action: 'DELETE',
    module: 'inquiries',
    entityId: id,
    summary: `Deleted inquiry from ${existing.company}`,
    ipAddress: getClientIp(req),
  })

  return NextResponse.json({ ok: true })
}
