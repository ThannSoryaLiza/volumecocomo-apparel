import { NextResponse } from 'next/server'
import { getClientIp, requireAdmin } from '@/lib/auth'
import { getDb, logActivity } from '@/lib/db'
import { fetchCarrierTracking, type CarrierConfigRow } from '@/lib/carrier-tracking'

export async function GET(req: Request) {
  const auth = await requireAdmin('logistics', 'view')
  if (auth.errorResponse) return auth.errorResponse

  const url = new URL(req.url)
  const q = (url.searchParams.get('q') || '').trim().toUpperCase()

  const db = getDb()
  const shipments = q
    ? db
        .prepare('SELECT * FROM shipments WHERE UPPER(tracking_number) LIKE ? ORDER BY updated_at DESC')
        .all(`%${q}%`)
    : db.prepare('SELECT * FROM shipments ORDER BY updated_at DESC').all()

  const eventsStmt = db.prepare('SELECT * FROM shipment_events WHERE shipment_id = ? ORDER BY event_time DESC')
  const enriched = (shipments as Array<Record<string, unknown>>).map((s) => ({
    ...s,
    events: eventsStmt.all(s.id as number),
  }))

  return NextResponse.json({ shipments: enriched })
}

export async function POST(req: Request) {
  const auth = await requireAdmin('logistics', 'create')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json()) as {
      tracking_number?: string
      reference_type?: string
      carrier_code?: string
    }

    const trackingNumber = (body.tracking_number || '').trim().toUpperCase()
    const carrierCode = (body.carrier_code || '').trim()
    if (!trackingNumber || !carrierCode) {
      return NextResponse.json(
        { error: 'Container / tracking number and shipping carrier are required.' },
        { status: 400 },
      )
    }

    const db = getDb()
    const carrier = db.prepare('SELECT * FROM carrier_configs WHERE carrier_code = ?').get(carrierCode) as
      | CarrierConfigRow
      | undefined
    if (!carrier) {
      return NextResponse.json({ error: 'Selected carrier was not found.' }, { status: 404 })
    }

    // Call real carrier API — never generate fake tracking data
    const live = await fetchCarrierTracking(carrier, trackingNumber)
    const now = new Date().toISOString()

    const existing = db.prepare('SELECT id FROM shipments WHERE tracking_number = ?').get(trackingNumber) as
      | { id: number }
      | undefined

    let shipmentId: number
    if (existing) {
      shipmentId = existing.id
      db.prepare(
        `UPDATE shipments
         SET reference_type = ?, carrier_code = ?, carrier_name = ?, origin = ?, destination = ?, vessel_name = ?, voyage_number = ?,
             status = ?, eta = ?, last_location = ?, last_event_at = ?, last_synced_at = ?, raw_source = ?, updated_at = ?
         WHERE id = ?`,
      ).run(
        body.reference_type || 'Container',
        live.carrier_code,
        live.carrier_name,
        live.origin,
        live.destination,
        live.vessel_name,
        live.voyage_number,
        live.status,
        live.eta,
        live.last_location,
        live.last_event_at,
        now,
        live.raw_source,
        now,
        shipmentId,
      )
      db.prepare('DELETE FROM shipment_events WHERE shipment_id = ?').run(shipmentId)
    } else {
      const result = db
        .prepare(
          `INSERT INTO shipments (tracking_number, reference_type, carrier_code, carrier_name, origin, destination, vessel_name, voyage_number, status, eta, last_location, last_event_at, last_synced_at, raw_source, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .run(
          trackingNumber,
          body.reference_type || 'Container',
          live.carrier_code,
          live.carrier_name,
          live.origin,
          live.destination,
          live.vessel_name,
          live.voyage_number,
          live.status,
          live.eta,
          live.last_location,
          live.last_event_at,
          now,
          live.raw_source,
          now,
          now,
        )
      shipmentId = Number(result.lastInsertRowid)
    }

    const insertEvent = db.prepare(
      'INSERT INTO shipment_events (shipment_id, event_time, location, status_description, vessel_voyage, created_at) VALUES (?, ?, ?, ?, ?, ?)',
    )
    for (const ev of live.events) {
      insertEvent.run(shipmentId, ev.event_time, ev.location, ev.status_description, ev.vessel_voyage, now)
    }

    db.prepare('UPDATE carrier_configs SET last_sync_at = ? WHERE id = ?').run(now, carrier.id)

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'SYNC',
      module: 'logistics',
      entityId: shipmentId,
      summary: `Tracked container/reference ${trackingNumber} via ${carrier.carrier_name}`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ ok: true, shipmentId })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to fetch tracking information.'
    return NextResponse.json({ error: message }, { status: 422 })
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin('logistics', 'delete')
  if (auth.errorResponse) return auth.errorResponse

  const url = new URL(req.url)
  const id = Number(url.searchParams.get('id'))
  if (!id) return NextResponse.json({ error: 'Shipment ID is required.' }, { status: 400 })

  const db = getDb()
  const existing = db.prepare('SELECT tracking_number FROM shipments WHERE id = ?').get(id) as
    | { tracking_number: string }
    | undefined
  if (!existing) return NextResponse.json({ error: 'Shipment not found.' }, { status: 404 })

  db.prepare('DELETE FROM shipments WHERE id = ?').run(id)
  logActivity({
    userId: auth.user.id,
    userName: auth.user.name,
    userRole: auth.user.roleName,
    action: 'DELETE',
    module: 'logistics',
    entityId: id,
    summary: `Removed tracked shipment ${existing.tracking_number}`,
    ipAddress: getClientIp(req),
  })

  return NextResponse.json({ ok: true })
}
