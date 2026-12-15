import { NextResponse } from 'next/server'
import { getClientIp, requireAdmin } from '@/lib/auth'
import { getDb, logActivity } from '@/lib/db'
import type { CarrierConfigRow } from '@/lib/carrier-tracking'

export async function GET() {
  const auth = await requireAdmin('logistics', 'view')
  if (auth.errorResponse) return auth.errorResponse

  const db = getDb()
  const rows = db.prepare('SELECT * FROM carrier_configs ORDER BY id ASC').all() as CarrierConfigRow[]

  // Never expose raw API keys or secrets to the frontend
  const carriers = rows.map((c) => ({
    id: c.id,
    carrier_code: c.carrier_code,
    carrier_name: c.carrier_name,
    api_endpoint: c.api_endpoint,
    has_api_key: Boolean(c.api_key || process.env[`CARRIER_${c.carrier_code.toUpperCase()}_API_KEY`]),
    has_api_secret: Boolean(c.api_secret),
    auto_sync: c.auto_sync === 1,
    is_enabled: c.is_enabled === 1,
    last_sync_at: c.last_sync_at,
    updated_at: c.updated_at,
  }))

  return NextResponse.json({ carriers })
}

export async function PUT(req: Request) {
  const auth = await requireAdmin('logistics', 'edit')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as {
      id?: number
      api_endpoint?: string
      api_key?: string
      api_secret?: string
      auto_sync?: boolean
      is_enabled?: boolean
    }

    if (!body.id) {
      return NextResponse.json({ error: 'Carrier ID is required.' }, { status: 400 })
    }

    const db = getDb()
    const existing = db.prepare('SELECT * FROM carrier_configs WHERE id = ?').get(body.id) as
      | CarrierConfigRow
      | undefined
    if (!existing) {
      return NextResponse.json({ error: 'Carrier configuration not found.' }, { status: 404 })
    }

    const now = new Date().toISOString()
    const nextKey = body.api_key && body.api_key.trim() !== '' ? body.api_key.trim() : existing.api_key
    const nextSecret =
      body.api_secret && body.api_secret.trim() !== '' ? body.api_secret.trim() : existing.api_secret

    db.prepare(
      `UPDATE carrier_configs
       SET api_endpoint = ?, api_key = ?, api_secret = ?, auto_sync = ?, is_enabled = ?, updated_at = ?
       WHERE id = ?`,
    ).run(
      (body.api_endpoint ?? existing.api_endpoint).trim(),
      nextKey,
      nextSecret,
      body.auto_sync ? 1 : 0,
      body.is_enabled ? 1 : 0,
      now,
      body.id,
    )

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'UPDATE',
      module: 'logistics',
      entityId: body.id,
      summary: `Updated carrier API configuration for ${existing.carrier_name}`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed to update carrier configuration.' }, { status: 500 })
  }
}
