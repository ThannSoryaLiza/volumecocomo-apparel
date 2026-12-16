import { NextResponse } from 'next/server'
import { getClientIp, requireAdmin } from '@/lib/auth'
import { getDb, logActivity } from '@/lib/db'
import { hashPassword } from '@/lib/password'

export async function GET() {
  const auth = await requireAdmin('users', 'view')
  if (auth.errorResponse) return auth.errorResponse

  const db = getDb()
  const users = db
    .prepare(
      `SELECT u.id, u.name, u.email, u.role_id, u.avatar_url, u.phone, u.department, u.is_active, u.last_login_at, u.created_at,
              r.name as role_name
       FROM users u
       JOIN roles r ON u.role_id = r.id
       ORDER BY u.id ASC`,
    )
    .all()

  return NextResponse.json({ users })
}

export async function POST(req: Request) {
  const auth = await requireAdmin('users', 'create')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as {
      name?: string
      email?: string
      password?: string
      role_id?: number
      phone?: string
      department?: string
      is_active?: boolean
    }

    const name = (body.name || '').trim()
    const email = (body.email || '').trim().toLowerCase()
    const password = body.password || ''
    const roleId = Number(body.role_id)

    if (!name || !email || password.length < 8 || !roleId) {
      return NextResponse.json(
        { error: 'Name, email, role, and password (8+ characters) are required.' },
        { status: 400 },
      )
    }

    const db = getDb()
    if (db.prepare('SELECT id FROM users WHERE LOWER(email) = ?').get(email)) {
      return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 })
    }

    const now = new Date().toISOString()
    const result = db
      .prepare(
        `INSERT INTO users (name, email, password_hash, role_id, avatar_url, phone, department, is_active, created_at, updated_at)
         VALUES (?, ?, ?, ?, '/placeholder-user.jpg', ?, ?, ?, ?, ?)`,
      )
      .run(
        name,
        email,
        hashPassword(password),
        roleId,
        (body.phone || '').trim(),
        (body.department || '').trim(),
        body.is_active === false ? 0 : 1,
        now,
        now,
      )

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'CREATE',
      module: 'users',
      entityId: Number(result.lastInsertRowid),
      summary: `Created admin account for ${name} (${email})`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true, id: Number(result.lastInsertRowid) }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create admin user.' }, { status: 500 })
  }
}

export async function PATCH(req: Request) {
  const auth = await requireAdmin('users', 'edit')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as {
      id?: number
      name?: string
      email?: string
      password?: string
      role_id?: number
      phone?: string
      department?: string
      is_active?: boolean
    }
    if (!body.id) return NextResponse.json({ error: 'User ID is required.' }, { status: 400 })

    const db = getDb()
    const existing = db.prepare('SELECT id, name, email, is_active, role_id FROM users WHERE id = ?').get(body.id) as
      | { id: number; name: string; email: string; is_active: number; role_id: number }
      | undefined
    if (!existing) return NextResponse.json({ error: 'User not found.' }, { status: 404 })

    if (body.id === auth.user.id && body.is_active === false) {
      return NextResponse.json({ error: 'You cannot deactivate your own account.' }, { status: 400 })
    }

    const now = new Date().toISOString()
    const nextName = (body.name || existing.name).trim()
    const nextEmail = (body.email || existing.email).trim().toLowerCase()
    const nextRoleId = body.role_id ? Number(body.role_id) : existing.role_id
    const nextActive = typeof body.is_active === 'boolean' ? (body.is_active ? 1 : 0) : existing.is_active

    db.prepare(
      'UPDATE users SET name = ?, email = ?, role_id = ?, phone = ?, department = ?, is_active = ?, updated_at = ? WHERE id = ?',
    ).run(
      nextName,
      nextEmail,
      nextRoleId,
      (body.phone || '').trim(),
      (body.department || '').trim(),
      nextActive,
      now,
      body.id,
    )

    if (body.password && body.password.length >= 8) {
      db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hashPassword(body.password), body.id)
    }

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'UPDATE',
      module: 'users',
      entityId: body.id,
      summary: `Updated admin account "${nextName}" (Active: ${nextActive === 1 ? 'Yes' : 'No'})`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed to update admin user.' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin('users', 'delete')
  if (auth.errorResponse) return auth.errorResponse

  const url = new URL(req.url)
  const id = Number(url.searchParams.get('id'))
  if (!id) return NextResponse.json({ error: 'User ID is required.' }, { status: 400 })
  if (id === auth.user.id) {
    return NextResponse.json({ error: 'You cannot delete your own active account.' }, { status: 400 })
  }

  const db = getDb()
  const existing = db.prepare('SELECT name FROM users WHERE id = ?').get(id) as { name: string } | undefined
  if (!existing) return NextResponse.json({ error: 'User not found.' }, { status: 404 })

  db.prepare('DELETE FROM users WHERE id = ?').run(id)
  logActivity({
    userId: auth.user.id,
    userName: auth.user.name,
    userRole: auth.user.roleName,
    action: 'DELETE',
    module: 'users',
    entityId: id,
    summary: `Deleted admin account "${existing.name}"`,
    ipAddress: getClientIp(req),
  })

  return NextResponse.json({ ok: true })
}
