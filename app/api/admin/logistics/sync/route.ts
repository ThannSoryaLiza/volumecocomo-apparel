import { NextResponse } from 'next/server'
import { getClientIp, requireAdmin } from '@/lib/auth'
import { getDb, logActivity } from '@/lib/db'
import { fetchCarrierTracking, type CarrierConfigRow } from '@/lib/carrier-tracking'

export async function POST(req: Request) {
  const auth = await requireAdmin('logistics', 'edit')
  if (auth.errorResponse) return auth.errorResponse

  try {
    const body = (await req.json().catch(() => ({}))) as { shipmentId?: number }
    const db = getDb()

    const shipments = body.shipmentId
      ? (db.prepare('SELECT * FROM shipments WHERE id = ?').all(body.shipmentId) as Array<{
          id: number
          tracking_number: string
          carrier_code: string
        }>)
      : (db.prepare('SELECT * FROM shipments').all() as Array<{
          id: number
          tracking_number: string
          carrier_code: string
        }>)

    if (shipments.length === 0) {
      return NextResponse.json({ synced: 0, errors: [] })
    }

    let synced = 0
    const errors: string[] = []
    const now = new Date().toISOString()

    for (const s of shipments) {
      const carrier = db
        .prepare('SELECT * FROM carrier_configs WHERE carrier_code = ?')
        .get(s.carrier_code) as CarrierConfigRow | undefined
      if (!carrier) {
        errors.push(`${s.tracking_number}: Carrier "${s.carrier_code}" not found.`)
        continue
      }

      try {
        const live = await fetchCarrierTracking(carrier, s.tracking_number)
        db.prepare(
          `UPDATE shipments
           SET origin = ?, destination = ?, vessel_name = ?, voyage_number = ?, status = ?, eta = ?,
               last_location = ?, last_event_at = ?, last_synced_at = ?, raw_source = ?, updated_at = ?
           WHERE id = ?`,
        ).run(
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
          s.id,
        )
        db.prepare('DELETE FROM shipment_events WHERE shipment_id = ?').run(s.id)
        const insertEvent = db.prepare(
          'INSERT INTO shipment_events (shipment_id, event_time, location, status_description, vessel_voyage, created_at) VALUES (?, ?, ?, ?, ?, ?)',
        )
        for (const ev of live.events) {
          insertEvent.run(s.id, ev.event_time, ev.location, ev.status_description, ev.vessel_voyage, now)
        }
        db.prepare('UPDATE carrier_configs SET last_sync_at = ? WHERE id = ?').run(now, carrier.id)
        synced++
      } catch (err) {
        errors.push(`${s.tracking_number}: ${err instanceof Error ? err.message : 'Sync failed'}`)
      }
    }

    logActivity({
      userId: auth.user.id,
      userName: auth.user.name,
      userRole: auth.user.roleName,
      action: 'SYNC',
      module: 'logistics',
      summary: `Synchronized ${synced} shipment(s)${errors.length ? ` (${errors.length} failed)` : ''}`,
      ipAddress: getClientIp(req),
    })

    return NextResponse.json({ synced, errors })
  } catch {
    return NextResponse.json({ error: 'Failed to synchronize shipments.' }, { status: 500 })
  }
}
