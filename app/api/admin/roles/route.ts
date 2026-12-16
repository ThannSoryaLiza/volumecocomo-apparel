import { NextResponse } from 'next/server'
import { getClientIp, requireAdmin } from '@/lib/auth'
import { getDb, logActivity } from '@/lib/db'
import type { PermissionsMap } from '@/lib/permissions'

export async function GET() {
  const auth = await requireAdmin('roles', 'view')
  if (auth.errorResponse) return auth.errorResponse

  const db = getDb()
  const rows = db.prepare('SELECT * FROM roles ORDER BY id ASC').all() as Array<{
    id: number
    name: string
    description: string
    permissions: string
    is_system: number
    created_at: string
    updated_at: string
  }>

  const roles = rows.map((r) => ({
    ...r,
    is_system: r.is_system === 1,
    permissions: (() => {
      try {
        return JSON.parse(r.permissions) as PermissionsMap
      } catch {
        return {}
      }
    })(),
  }))

  return NextResponse.json({ roles })
}

export async function POST(req: Request) {
  const auth = await requireAdmin('roles', 'create')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as {
      name?: string
      description?: string
      permissions?: PermissionsMap
    }

    const name = (body.name || '').trim()
    if (!name) return NextResponse.json({ error: 'Role name is required.' }, { status: 400 })

    const db = getDb()
    if (db.prepare('SELECT id FROM roles WHERE LOWER(name) = ?').get(name.toLowerCase())) {
      return NextResponse.json({ error: 'A role with this name already exists.' }, { status: 409 })
    }

    const now = new Date().toISOString()
    const result = db
      .prepare(
        'INSERT INTO roles (name, description, permissions, is_system, created_at, updated_at) VALUES (?, ?, ?, 0, ?, ?)',
      )
      .run(name, (body.description || '').trim(), JSON.stringify(body.permissions || {}), now, now)

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'CREATE',
      module: 'roles',
      entityId: Number(result.lastInsertRowid),
      summary: `Created role "${name}"`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true, id: Number(result.lastInsertRowid) }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create role.' }, { status: 500 })
  }
}

export async function PATCH(req: Request) {
  const auth = await requireAdmin('roles', 'edit')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as {
      id?: number
      name?: string
      description?: string
      permissions?: PermissionsMap
    }
    if (!body.id) return NextResponse.json({ error: 'Role ID is required.' }, { status: 400 })

    const db = getDb()
    const existing = db.prepare('SELECT id, name, is_system FROM roles WHERE id = ?').get(body.id) as
      | { id: number; name: string; is_system: number }
      | undefined
    if (!existing) return NextResponse.json({ error: 'Role not found.' }, { status: 404 })

    const now = new Date().toISOString()
    db.prepare('UPDATE roles SET name = ?, description = ?, permissions = ?, updated_at = ? WHERE id = ?').run(
      existing.name === 'Super Admin' ? 'Super Admin' : (body.name || existing.name).trim(),
      (body.description || '').trim(),
      JSON.stringify(body.permissions || {}),
      now,
      body.id,
    )

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'UPDATE',
      module: 'roles',
      entityId: body.id,
      summary: `Updated permissions for role "${existing.name}"`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed to update role.' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin('roles', 'delete')
  if (auth.errorResponse) return auth.errorResponse

  const url = new URL(req.url)
  const id = Number(url.searchParams.get('id'))
  if (!id) return NextResponse.json({ error: 'Role ID is required.' }, { status: 400 })

  const db = getDb()
  const existing = db.prepare('SELECT name, is_system FROM roles WHERE id = ?').get(id) as
    | { name: string; is_system: number }
    | undefined
  if (!existing) return NextResponse.json({ error: 'Role not found.' }, { status: 404 })
  if (existing.is_system === 1) {
    return NextResponse.json({ error: 'System roles cannot be deleted.' }, { status: 400 })
  }

  const assigned = (db.prepare('SELECT COUNT(*) as c FROM users WHERE role_id = ?').get(id) as { c: number }).c
  if (assigned > 0) {
    return NextResponse.json({ error: 'Reassign users before deleting this role.' }, { status: 400 })
  }

  db.prepare('DELETE FROM roles WHERE id = ?').run(id)
  logActivity({
    userId: auth.user.id,
    userName: auth.user.name,
    userRole: auth.user.roleName,
    action: 'DELETE',
    module: 'roles',
    entityId: id,
    summary: `Deleted role "${existing.name}"`,
    ipAddress: getClientIp(req),
  })

  return NextResponse.json({ ok: true })
}
