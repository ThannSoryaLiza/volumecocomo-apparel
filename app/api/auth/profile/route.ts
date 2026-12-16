import { NextResponse } from 'next/server'
import { getClientIp, requireAdmin } from '@/lib/auth'
import { getDb, logActivity } from '@/lib/db'

export async function PATCH(req: Request) {
  const auth = await requireAdmin()
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as {
      name?: string
      email?: string
      phone?: string
      department?: string
      avatarUrl?: string
    }

    const name = (body.name || '').trim()
    const email = (body.email || '').trim().toLowerCase()
    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required.' }, { status: 400 })
    }

    const db = getDb()
    const duplicate = db.prepare('SELECT id FROM users WHERE LOWER(email) = ? AND id != ?').get(email, auth.user.id)
    if (duplicate) {
      return NextResponse.json({ error: 'That email address is already in use.' }, { status: 409 })
    }

    const now = new Date().toISOString()
    db.prepare(
      'UPDATE users SET name = ?, email = ?, phone = ?, department = ?, avatar_url = ?, updated_at = ? WHERE id = ?',
    ).run(
      name,
      email,
      (body.phone || '').trim(),
      (body.department || '').trim(),
      (body.avatarUrl || auth.user.avatarUrl || '/placeholder-user.jpg').trim(),
      now,
      auth.user.id,
    )

    logActivity({
      userId: auth.user.id,
      userName: name,
      userRole: auth.user.roleName,
      action: 'UPDATE',
      module: 'auth',
      entityId: auth.user.id,
      summary: `${name} updated their account profile`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed to update profile.' }, { status: 500 })
  }
}
