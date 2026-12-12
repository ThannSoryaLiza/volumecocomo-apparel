import { NextResponse } from 'next/server'
import { getClientIp, requireAdmin } from '@/lib/auth'
import { getDb, logActivity } from '@/lib/db'

export async function GET() {
  const auth = await requireAdmin('logistics', 'view')
  if (auth.errorResponse) return auth.errorResponse

  const db = getDb()
  const routes = db.prepare('SELECT * FROM shipping_routes ORDER BY id ASC').all()
  return NextResponse.json({ routes })
}

export async function POST(req: Request) {
  const auth = await requireAdmin('logistics', 'create')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as {
      origin?: string
      destination?: string
      sea_transit?: string
      air_transit?: string
      incoterms?: string
      is_active?: boolean
    }

    const destination = (body.destination || '').trim()
    const sea = (body.sea_transit || '').trim()
    const air = (body.air_transit || '').trim()
    if (!destination || !sea || !air) {
      return NextResponse.json(
        { error: 'Destination, sea transit time, and air transit time are required.' },
        { status: 400 },
      )
    }

    const now = new Date().toISOString()
    const db = getDb()
    const result = db
      .prepare(
        `INSERT INTO shipping_routes (origin, destination, sea_transit, air_transit, incoterms, is_active, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        (body.origin || 'Sihanoukville / Phnom Penh, Cambodia').trim(),
        destination,
        sea,
        air,
        (body.incoterms || 'FOB / CIF').trim(),
        body.is_active === false ? 0 : 1,
        now,
        now,
      )

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'CREATE',
      module: 'logistics',
      entityId: Number(result.lastInsertRowid),
      summary: `Added Cambodia export route to ${destination}`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true, id: Number(result.lastInsertRowid) }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create shipping route.' }, { status: 500 })
  }
}

export async function PATCH(req: Request) {
  const auth = await requireAdmin('logistics', 'edit')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as {
      id?: number
      origin?: string
      destination?: string
      sea_transit?: string
      air_transit?: string
      incoterms?: string
      is_active?: boolean
    }

    if (!body.id) {
      return NextResponse.json({ error: 'Route ID is required.' }, { status: 400 })
    }

    const now = new Date().toISOString()
    const db = getDb()
    db.prepare(
      `UPDATE shipping_routes
       SET origin = ?, destination = ?, sea_transit = ?, air_transit = ?, incoterms = ?, is_active = ?, updated_at = ?
       WHERE id = ?`,
    ).run(
      (body.origin || 'Sihanoukville / Phnom Penh, Cambodia').trim(),
      (body.destination || '').trim(),
      (body.sea_transit || '').trim(),
      (body.air_transit || '').trim(),
      (body.incoterms || 'FOB / CIF').trim(),
      body.is_active === false ? 0 : 1,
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
      summary: `Updated shipping route to ${body.destination}`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed to update shipping route.' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin('logistics', 'delete')
  if (auth.errorResponse) return auth.errorResponse

  const url = new URL(req.url)
  const id = Number(url.searchParams.get('id'))
  if (!id) return NextResponse.json({ error: 'Route ID is required.' }, { status: 400 })

  const db = getDb()
  db.prepare('DELETE FROM shipping_routes WHERE id = ?').run(id)
  logActivity({
    userId: auth.user.id,
    userName: auth.user.name,
    userRole: auth.user.roleName,
    action: 'DELETE',
    module: 'logistics',
    entityId: id,
    summary: `Deleted shipping route #${id}`,
    ipAddress: getClientIp(req),
  })

  return NextResponse.json({ ok: true })
}
