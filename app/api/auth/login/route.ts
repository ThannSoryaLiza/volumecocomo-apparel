import { NextResponse } from 'next/server'
import { getDb, logActivity } from '@/lib/db'
import { verifyPassword } from '@/lib/password'
import { createSessionToken, getClientIp, SESSION_COOKIE_NAME } from '@/lib/auth'

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: string; password?: string }
    const email = (body.email || '').trim().toLowerCase()
    const password = body.password || ''

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 })
    }

    const db = getDb()
    const user = db
      .prepare(
        `SELECT u.id, u.name, u.email, u.password_hash, u.is_active, r.name as role_name
         FROM users u
         JOIN roles r ON u.role_id = r.id
         WHERE LOWER(u.email) = ?`,
      )
      .get(email) as
      | {
          id: number
          name: string
          email: string
          password_hash: string
          is_active: number
          role_name: string
        }
      | undefined

    if (!user || !verifyPassword(password, user.password_hash)) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 })
    }

    if (user.is_active !== 1) {
      return NextResponse.json({ error: 'Your account has been deactivated. Contact a Super Admin.' }, { status: 403 })
    }

    const now = new Date().toISOString()
    db.prepare('UPDATE users SET last_login_at = ?, updated_at = ? WHERE id = ?').run(now, now, user.id)

    logActivity({
      userId: user.id,
      userName: user.name,
      userRole: user.role_name,
      action: 'LOGIN',
      module: 'auth',
      entityId: user.id,
      summary: `${user.name} signed in to the Admin Dashboard`,
      ipAddress: getClientIp(req),
    })

    const token = createSessionToken(user.id)
    const res = NextResponse.json({
      ok: true,
      user: { id: user.id, name: user.name, email: user.email, roleName: user.role_name },
    })

    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 12,
    })

    return res
  } catch {
    return NextResponse.json({ error: 'Failed to sign in.' }, { status: 500 })
  }
}
