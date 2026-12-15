import { NextResponse } from 'next/server'
import { getClientIp, requireAdmin } from '@/lib/auth'
import { getDb, logActivity } from '@/lib/db'
import type { ModuleKey } from '@/lib/permissions'

const SECTION_MODULE_MAP: Record<string, ModuleKey> = {
  factory_profile: 'factory_profile',
  partnerships: 'partnerships',
  showroom: 'showroom',
  general_settings: 'settings',
}

export async function GET(req: Request) {
  const url = new URL(req.url)
  const key = url.searchParams.get('key') || ''
  const moduleKey = SECTION_MODULE_MAP[key]
  if (!moduleKey) {
    return NextResponse.json({ error: 'Invalid section key.' }, { status: 400 })
  }

  const auth = await requireAdmin(moduleKey, 'view')
  if (auth.errorResponse) return auth.errorResponse

  const db = getDb()
  const row = db.prepare('SELECT data, updated_at, updated_by FROM site_sections WHERE key = ?').get(key) as
    | { data: string; updated_at: string; updated_by: string }
    | undefined

  return NextResponse.json({
    key,
    data: row ? JSON.parse(row.data) : {},
    updatedAt: row?.updated_at || null,
    updatedBy: row?.updated_by || null,
  })
}

export async function PUT(req: Request) {
  try {
    const body = (await req.json()) as { key?: string; data?: Record<string, unknown> }
    const key = body.key || ''
    const moduleKey = SECTION_MODULE_MAP[key]
    if (!moduleKey || !body.data) {
      return NextResponse.json({ error: 'Valid section key and data are required.' }, { status: 400 })
    }

    const auth = await requireAdmin(moduleKey, 'edit')
    if (auth.errorResponse) return auth.errorResponse

    const now = new Date().toISOString()
    const db = getDb()
    db.prepare(
      `INSERT INTO site_sections (key, data, updated_at, updated_by)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(key) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at, updated_by = excluded.updated_by`,
    ).run(key, JSON.stringify(body.data), now, auth.user.name)

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'UPDATE',
      module: moduleKey,
      entityId: key,
      summary: `Updated ${key.replace(/_/g, ' ')} content`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true, updatedAt: now })
  } catch {
    return NextResponse.json({ error: 'Failed to save section.' }, { status: 500 })
  }
}
