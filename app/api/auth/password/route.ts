import { NextResponse } from 'next/server'
import { getClientIp, requireAdmin } from '@/lib/auth'
import { getDb, logActivity } from '@/lib/db'
import { hashPassword, verifyPassword } from '@/lib/password'

export async function POST(req: Request) {
  const auth = await requireAdmin()
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as { currentPassword?: string; newPassword?: string }
    const currentPassword = body.currentPassword || ''
    const newPassword = body.newPassword || ''

    if (!currentPassword || newPassword.length < 8) {
      return NextResponse.json(
        { error: 'Current password is required and new password must be at least 8 characters.' },
        { status: 400 },
      )
    }

    const db = getDb()
    const row = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(auth.user.id) as
      | { password_hash: string }
      | undefined

    if (!row || !verifyPassword(currentPassword, row.password_hash)) {
      return NextResponse.json({ error: 'Current password is incorrect.' }, { status: 400 })
    }

    const now = new Date().toISOString()
    db.prepare('UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?').run(
      hashPassword(newPassword),
      now,
      auth.user.id,
    )

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'PASSWORD_CHANGE',
      module: 'auth',
      entityId: auth.user.id,
      summary: `${auth.user.name} changed their account password`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed to update password.' }, { status: 500 })
  }
}
