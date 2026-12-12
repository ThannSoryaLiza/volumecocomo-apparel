export type CarrierConfigRow = {
  id: number
  carrier_code: string
  carrier_name: string
  api_endpoint: string
  api_key: string
  api_secret: string
  auto_sync: number
  is_enabled: number
  last_sync_at: string | null
  updated_at: string
}

export type CarrierEvent = {
  event_time: string
  location: string
  status_description: string
  vessel_voyage: string
}

export type CarrierTrackingResult = {
  tracking_number: string
  carrier_code: string
  carrier_name: string
  origin: string
  destination: string
  vessel_name: string
  voyage_number: string
  status: string
  eta: string
  last_location: string
  last_event_at: string
  events: CarrierEvent[]
  raw_source: string
}

export async function fetchCarrierTracking(
  carrier: CarrierConfigRow,
  trackingNumber: string,
): Promise<CarrierTrackingResult> {
  const apiKey = carrier.api_key || process.env[`CARRIER_${carrier.carrier_code.toUpperCase()}_API_KEY`] || ''
  const endpoint = carrier.api_endpoint.trim()

  if (!carrier.is_enabled || !endpoint || !apiKey) {
    throw new Error(
      `Live API credentials for ${carrier.carrier_name} are not configured. Enable the carrier and provide a valid API endpoint and key in Carrier API Settings.`,
    )
  }

  const encoded = encodeURIComponent(trackingNumber.trim())
  const url = endpoint.includes('{trackingNumber}')
    ? endpoint.replace('{trackingNumber}', encoded)
    : `${endpoint}${endpoint.includes('?') ? '&' : '?'}trackingNumber=${encoded}`

  const headers: Record<string, string> = {
    Accept: 'application/json',
    'X-API-Key': apiKey,
    Authorization: `Bearer ${apiKey}`,
  }
  if (carrier.api_secret) {
    headers['X-API-Secret'] = carrier.api_secret
  }

  const res = await fetch(url, {
    method: 'GET',
    headers,
    cache: 'no-store',
    signal: AbortSignal.timeout(15000),
  })

  if (!res.ok) {
    const errText = await res.text().catch(() => '')
    throw new Error(
      `${carrier.carrier_name} API returned HTTP ${res.status}${errText ? `: ${errText.slice(0, 180)}` : ''}`,
    )
  }

  const payload = (await res.json()) as Record<string, unknown>

  // Normalize DCSA / standard carrier tracking response shapes
  const rawEvents = Array.isArray(payload.events)
    ? payload.events
    : Array.isArray((payload.data as Record<string, unknown> | undefined)?.events)
      ? ((payload.data as Record<string, unknown>).events as unknown[])
      : []

  const events: CarrierEvent[] = rawEvents
    .map((ev) => {
      const e = ev as Record<string, unknown>
      const locObj = e.location as Record<string, unknown> | undefined
      const vesselObj = e.vessel as Record<string, unknown> | undefined
      return {
        event_time: String(e.eventDateTime || e.event_time || e.timestamp || e.date || ''),
        location: String(
          locObj?.locationName || locObj?.city || e.location || e.port || 'Unknown location',
        ),
        status_description: String(
          e.description || e.eventType || e.shipmentEventTypeCode || e.status || 'Tracking update',
        ),
        vessel_voyage: String(
          vesselObj?.vesselName
            ? `${vesselObj.vesselName}${e.voyageNumber ? ` / ${e.voyageNumber}` : ''}`
            : e.vessel_voyage || e.vessel || '',
        ),
      }
    })
    .filter((ev) => ev.event_time || ev.status_description)

  const latest = events[0]
  return {
    tracking_number: trackingNumber.trim().toUpperCase(),
    carrier_code: carrier.carrier_code,
    carrier_name: carrier.carrier_name,
    origin: String(payload.origin || (payload.route as Record<string, unknown> | undefined)?.origin || ''),
    destination: String(
      payload.destination || (payload.route as Record<string, unknown> | undefined)?.destination || '',
    ),
    vessel_name: String(payload.vesselName || payload.vessel || ''),
    voyage_number: String(payload.voyageNumber || payload.voyage || ''),
    status: String(payload.status || latest?.status_description || 'Synced'),
    eta: String(payload.eta || payload.estimatedArrivalDate || ''),
    last_location: latest?.location || String(payload.lastLocation || ''),
    last_event_at: latest?.event_time || '',
    events,
    raw_source: carrier.carrier_name,
  }
}
