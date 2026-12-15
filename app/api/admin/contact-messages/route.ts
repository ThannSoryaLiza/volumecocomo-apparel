import { NextResponse } from 'next/server'
import { getClientIp, requireAdmin } from '@/lib/auth'
import { getDb, logActivity } from '@/lib/db'

export async function GET() {
  const auth = await requireAdmin('contact_messages', 'view')
  if (auth.errorResponse) return auth.errorResponse

  const db = getDb()
  const messages = db.prepare('SELECT * FROM contact_messages ORDER BY id DESC').all()
  return NextResponse.json({ messages })
}

export async function PATCH(req: Request) {
  const auth = await requireAdmin('contact_messages', 'edit')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as { id?: number; status?: string; admin_notes?: string }
    if (!body.id) return NextResponse.json({ error: 'Message ID is required.' }, { status: 400 })

    const allowed = ['New', 'In Progress', 'Replied', 'Closed']
    const db = getDb()
    const existing = db.prepare('SELECT id, subject, status FROM contact_messages WHERE id = ?').get(body.id) as
      | { id: number; subject: string; status: string }
      | undefined
    if (!existing) return NextResponse.json({ error: 'Message not found.' }, { status: 404 })

    const nextStatus = allowed.includes(body.status || '') ? (body.status as string) : existing.status
    const now = new Date().toISOString()

    db.prepare('UPDATE contact_messages SET status = ?, admin_notes = ?, updated_at = ? WHERE id = ?').run(
      nextStatus,
      (body.admin_notes ?? '').trim(),
      now,
      body.id,
    )

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'UPDATE',
      module: 'contact_messages',
      entityId: body.id,
      summary: `Updated contact message "${existing.subject}" to "${nextStatus}"`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed to update contact message.' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin('contact_messages', 'delete')
  if (auth.errorResponse) return auth.errorResponse

  const url = new URL(req.url)
  const id = Number(url.searchParams.get('id'))
  if (!id) return NextResponse.json({ error: 'Message ID is required.' }, { status: 400 })

  const db = getDb()
  db.prepare('DELETE FROM contact_messages WHERE id = ?').run(id)
  logActivity({
    userId: auth.user.id,
    userName: auth.user.name,
    userRole: auth.user.roleName,
    action: 'DELETE',
    module: 'contact_messages',
    entityId: id,
    summary: `Deleted contact message #${id}`,
    ipAddress: getClientIp(req),
  })

  return NextResponse.json({ ok: true })
}
