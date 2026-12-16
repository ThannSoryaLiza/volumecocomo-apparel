'use client'

import { useEffect, useState } from 'react'
import {
  AlertCircle,
  Anchor,
  CheckCircle2,
  KeyRound,
  Plus,
  RefreshCw,
  Search,
  Ship,
  Trash2,
} from 'lucide-react'
import { ConfirmDialog } from '@/components/admin/confirm-dialog'

type ShippingRoute = {
  id: number
  origin: string
  destination: string
  sea_transit: string
  air_transit: string
  incoterms: string
  is_active: number
}

type CarrierConfig = {
  id: number
  carrier_code: string
  carrier_name: string
  api_endpoint: string
  has_api_key: boolean
  has_api_secret: boolean
  auto_sync: boolean
  is_enabled: boolean
  last_sync_at: string | null
}

type ShipmentEvent = {
  id: number
  event_time: string
  location: string
  status_description: string
  vessel_voyage: string
}

type Shipment = {
  id: number
  tracking_number: string
  reference_type: string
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
  last_synced_at: string | null
  events: ShipmentEvent[]
}

export default function AdminLogisticsPage() {
  const [tab, setTab] = useState<'tracking' | 'routes' | 'carriers'>('tracking')

  const [shipments, setShipments] = useState<Shipment[]>([])
  const [routes, setRoutes] = useState<ShippingRoute[]>([])
  const [carriers, setCarriers] = useState<CarrierConfig[]>([])

  const [searchQuery, setSearchQuery] = useState('')
  const [trackNumber, setTrackNumber] = useState('')
  const [refType, setRefType] = useState('Container')
  const [selectedCarrier, setSelectedCarrier] = useState('maersk')

  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // Route form
  const [routeDest, setRouteDest] = useState('')
  const [routeSea, setRouteSea] = useState('')
  const [routeAir, setRouteAir] = useState('')
  const [routeIncoterms, setRouteIncoterms] = useState('FOB / CIF')

  // Carrier edit state
  const [carrierEdits, setCarrierEdits] = useState<
    Record<number, { api_endpoint: string; api_key: string; api_secret: string; auto_sync: boolean; is_enabled: boolean }>
  >({})

  const [deleteRoute, setDeleteRoute] = useState<ShippingRoute | null>(null)
  const [deleteShipment, setDeleteShipment] = useState<Shipment | null>(null)

  async function loadAll() {
    const [sRes, rRes, cRes] = await Promise.all([
      fetch(`/api/admin/logistics/shipments?q=${encodeURIComponent(searchQuery)}`),
      fetch('/api/admin/logistics/routes'),
      fetch('/api/admin/logistics/carriers'),
    ])
    if (sRes.ok) setShipments((await sRes.json()).shipments)
    if (rRes.ok) setRoutes((await rRes.json()).routes)
    if (cRes.ok) {
      const list = (await cRes.json()).carriers as CarrierConfig[]
      setCarriers(list)
      const map: typeof carrierEdits = {}
      for (const c of list) {
        map[c.id] = {
          api_endpoint: c.api_endpoint,
          api_key: '',
          api_secret: '',
          auto_sync: c.auto_sync,
          is_enabled: c.is_enabled,
        }
      }
      setCarrierEdits(map)
    }
  }

  useEffect(() => {
    loadAll()
  }, [])

  async function handleTrackShipment(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    setMessage('')
    try {
      const res = await fetch('/api/admin/logistics/shipments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tracking_number: trackNumber,
          reference_type: refType,
          carrier_code: selectedCarrier,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Tracking lookup failed')
      setMessage(`Successfully synchronized live tracking for ${trackNumber.toUpperCase()}.`)
      setTrackNumber('')
      await loadAll()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Tracking lookup failed')
    } finally {
      setBusy(false)
    }
  }

  async function handleSync(shipmentId?: number) {
    setBusy(true)
    setError('')
    setMessage('')
    try {
      const res = await fetch('/api/admin/logistics/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(shipmentId ? { shipmentId } : {}),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Sync failed')
      if (data.errors?.length) {
        setError(data.errors.join(' | '))
      }
      setMessage(`Synchronized ${data.synced} shipment(s).`)
      await loadAll()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sync failed')
    } finally {
      setBusy(false)
    }
  }

  async function handleAddRoute(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const res = await fetch('/api/admin/logistics/routes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        destination: routeDest,
        sea_transit: routeSea,
        air_transit: routeAir,
        incoterms: routeIncoterms,
      }),
    })
    setBusy(false)
    if (res.ok) {
      setRouteDest('')
      setRouteSea('')
      setRouteAir('')
      await loadAll()
    }
  }

  async function saveCarrier(carrierId: number) {
    const edit = carrierEdits[carrierId]
    if (!edit) return
    setBusy(true)
    setError('')
    setMessage('')
    const res = await fetch('/api/admin/logistics/carriers', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: carrierId, ...edit }),
    })
    setBusy(false)
    if (res.ok) {
      setMessage('Carrier API configuration saved securely on backend.')
      await loadAll()
    } else {
      setError('Failed to save carrier configuration.')
    }
  }

  const configuredCarriersCount = carriers.filter((c) => c.is_enabled && c.has_api_key).length

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-5">
        <div>
          <h2 className="font-display text-xl font-bold">Logistics & Transit Times</h2>
          <p className="text-sm text-muted-foreground">
            Manage Cambodia export routes, live shipping carrier APIs, and container tracking history.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              configuredCarriersCount > 0 ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'
            }`}
          >
            {configuredCarriersCount > 0 ? (
              <CheckCircle2 className="size-3.5" />
            ) : (
              <AlertCircle className="size-3.5" />
            )}
            {configuredCarriersCount} Live Carrier API(s) Configured
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b pb-3">
        {[
          { id: 'tracking', label: 'Container & Shipment Tracking', icon: Ship },
          { id: 'routes', label: 'Cambodia Export Routes', icon: Anchor },
          { id: 'carriers', label: 'Carrier API Credentials', icon: KeyRound },
        ].map((t) => {
          const Icon = t.icon
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                tab === t.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`}
            >
              <Icon className="size-4" />
              {t.label}
            </button>
          )
        })}
      </div>

      {error && (
        <div className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}
      {message && (
        <div className="rounded-md border border-emerald-600/30 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {message}
        </div>
      )}

      {/* TAB 1: CONTAINER TRACKING */}
      {tab === 'tracking' && (
        <div className="space-y-6">
          {configuredCarriersCount === 0 && (
            <div className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
              <AlertCircle className="mt-0.5 size-5 shrink-0" />
              <div>
                <p className="font-semibold">No live shipping carrier API credentials configured</p>
                <p className="mt-0.5 text-xs leading-relaxed">
                  To search and synchronize real container tracking events, configure a carrier API endpoint and key in
                  the <strong>Carrier API Credentials</strong> tab. VolumeCocomo never generates fake or simulated
                  tracking data.
                </p>
              </div>
            </div>
          )}

          {/* Track New Container */}
          <form onSubmit={handleTrackShipment} className="grid gap-3 rounded-xl border bg-card p-5 md:grid-cols-12">
            <input
              required
              value={trackNumber}
              onChange={(e) => setTrackNumber(e.target.value)}
              placeholder="Container / Booking / B/L Number (e.g., MSKU1234567)"
              className="rounded-md border bg-background px-3.5 py-2.5 text-sm md:col-span-4"
            />
            <select
              value={refType}
              onChange={(e) => setRefType(e.target.value)}
              className="rounded-md border bg-background px-3 py-2.5 text-sm md:col-span-2"
            >
              <option value="Container">Container</option>
              <option value="Booking">Booking</option>
              <option value="Bill of Lading">Bill of Lading</option>
              <option value="Air Waybill">Air Waybill</option>
            </select>
            <select
              value={selectedCarrier}
              onChange={(e) => setSelectedCarrier(e.target.value)}
              className="rounded-md border bg-background px-3 py-2.5 text-sm md:col-span-3"
            >
              {carriers.map((c) => (
                <option key={c.carrier_code} value={c.carrier_code}>
                  {c.carrier_name} {c.is_enabled && c.has_api_key ? '(Ready)' : '(Not Configured)'}
                </option>
              ))}
            </select>
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50 md:col-span-3"
            >
              <Search className="size-4" />
              {busy ? 'Querying API...' : 'Track & Save'}
            </button>
          </form>

          {/* Search & Sync Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter stored shipments..."
                className="rounded-md border bg-card px-3.5 py-2 text-sm"
              />
              <button
                type="button"
                onClick={loadAll}
                className="rounded-md border bg-card px-3 py-2 text-xs font-semibold hover:bg-secondary"
              >
                Filter
              </button>
            </div>
            <button
              type="button"
              disabled={busy || shipments.length === 0}
              onClick={() => handleSync()}
              className="inline-flex items-center gap-2 rounded-md border bg-card px-4 py-2 text-xs font-semibold hover:bg-secondary disabled:opacity-50"
            >
              <RefreshCw className={`size-3.5 ${busy ? 'animate-spin' : ''}`} />
              Sync All Shipments
            </button>
          </div>

          {/* Stored Shipments */}
          {shipments.length === 0 ? (
            <div className="rounded-xl border border-dashed bg-card p-10 text-center text-sm text-muted-foreground">
              No tracked shipments in database yet.
            </div>
          ) : (
            <div className="space-y-4">
              {shipments.map((s) => (
                <div key={s.id} className="rounded-xl border bg-card p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-base font-bold text-primary">{s.tracking_number}</span>
                        <span className="rounded bg-secondary px-2 py-0.5 text-xs font-medium">{s.reference_type}</span>
                        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                          {s.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Carrier: {s.carrier_name} · Vessel/Voyage: {s.vessel_name || '—'} {s.voyage_number} · ETA:{' '}
                        {s.eta || '—'}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Latest Location: {s.last_location || '—'} · Last Synced:{' '}
                        {s.last_synced_at ? new Date(s.last_synced_at).toLocaleString() : 'Never'}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleSync(s.id)}
                        className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold hover:bg-secondary"
                      >
                        <RefreshCw className="size-3.5" /> Sync
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteShipment(s)}
                        className="rounded-md border p-1.5 text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>

                  {s.events.length > 0 && (
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="text-muted-foreground">
                            <th className="pb-2 font-semibold">Date / Time</th>
                            <th className="pb-2 font-semibold">Location</th>
                            <th className="pb-2 font-semibold">Activity</th>
                            <th className="pb-2 font-semibold">Vessel / Voyage</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {s.events.map((ev) => (
                            <tr key={ev.id}>
                              <td className="py-2 font-mono">{ev.event_time}</td>
                              <td className="py-2 font-medium">{ev.location}</td>
                              <td className="py-2">{ev.status_description}</td>
                              <td className="py-2 text-muted-foreground">{ev.vessel_voyage || '—'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: CAMBODIA EXPORT ROUTES */}
      {tab === 'routes' && (
        <div className="space-y-6">
          <form onSubmit={handleAddRoute} className="grid gap-3 rounded-xl border bg-card p-5 md:grid-cols-12">
            <input
              required
              value={routeDest}
              onChange={(e) => setRouteDest(e.target.value)}
              placeholder="Destination (e.g. Hamburg, Germany)"
              className="rounded-md border bg-background px-3 py-2 text-sm md:col-span-4"
            />
            <input
              required
              value={routeSea}
              onChange={(e) => setRouteSea(e.target.value)}
              placeholder="Sea transit (e.g. 26 – 30 days)"
              className="rounded-md border bg-background px-3 py-2 text-sm md:col-span-3"
            />
            <input
              required
              value={routeAir}
              onChange={(e) => setRouteAir(e.target.value)}
              placeholder="Air transit (e.g. 2 – 3 days)"
              className="rounded-md border bg-background px-3 py-2 text-sm md:col-span-2"
            />
            <input
              value={routeIncoterms}
              onChange={(e) => setRouteIncoterms(e.target.value)}
              placeholder="Incoterms"
              className="rounded-md border bg-background px-3 py-2 text-sm md:col-span-1"
            />
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center justify-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 md:col-span-2"
            >
              <Plus className="size-4" /> Add Route
            </button>
          </form>

          <div className="overflow-hidden rounded-xl border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-secondary/50 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 font-semibold">Origin (Cambodia)</th>
                  <th className="px-5 py-3 font-semibold">Destination</th>
                  <th className="px-5 py-3 font-semibold">Sea Freight</th>
                  <th className="px-5 py-3 font-semibold">Air Freight</th>
                  <th className="px-5 py-3 font-semibold">Incoterms</th>
                  <th className="px-5 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {routes.map((r) => (
                  <tr key={r.id}>
                    <td className="px-5 py-3 text-muted-foreground">{r.origin}</td>
                    <td className="px-5 py-3 font-semibold">{r.destination}</td>
                    <td className="px-5 py-3">{r.sea_transit}</td>
                    <td className="px-5 py-3">{r.air_transit}</td>
                    <td className="px-5 py-3 text-xs">{r.incoterms}</td>
                    <td className="px-5 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setDeleteRoute(r)}
                        className="rounded border p-1.5 text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: CARRIER API CREDENTIALS */}
      {tab === 'carriers' && (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            API keys and secrets are stored exclusively on the server and never returned to the browser. Leave the key
            field blank to keep an existing stored credential.
          </p>
          {carriers.map((c) => {
            const edit = carrierEdits[c.id] || {
              api_endpoint: c.api_endpoint,
              api_key: '',
              api_secret: '',
              auto_sync: c.auto_sync,
              is_enabled: c.is_enabled,
            }
            return (
              <div key={c.id} className="space-y-4 rounded-xl border bg-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold">{c.carrier_name}</h3>
                    <p className="text-xs text-muted-foreground">
                      Code: <span className="font-mono">{c.carrier_code}</span> · Key Status:{' '}
                      <strong>{c.has_api_key ? 'Stored on backend' : 'Not set'}</strong>
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={edit.is_enabled}
                        onChange={(e) =>
                          setCarrierEdits({
                            ...carrierEdits,
                            [c.id]: { ...edit, is_enabled: e.target.checked },
                          })
                        }
                      />
                      Enabled
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={edit.auto_sync}
                        onChange={(e) =>
                          setCarrierEdits({
                            ...carrierEdits,
                            [c.id]: { ...edit, auto_sync: e.target.checked },
                          })
                        }
                      />
                      Auto-Sync
                    </label>
                  </div>
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                  <input
                    value={edit.api_endpoint}
                    onChange={(e) =>
                      setCarrierEdits({
                        ...carrierEdits,
                        [c.id]: { ...edit, api_endpoint: e.target.value },
                      })
                    }
                    placeholder="API Endpoint URL"
                    className="rounded-md border bg-background px-3 py-2 text-sm"
                  />
                  <input
                    type="password"
                    value={edit.api_key}
                    onChange={(e) =>
                      setCarrierEdits({
                        ...carrierEdits,
                        [c.id]: { ...edit, api_key: e.target.value },
                      })
                    }
                    placeholder={c.has_api_key ? '•••••••• (Saved — enter to replace)' : 'Enter API Key / Token'}
                    className="rounded-md border bg-background px-3 py-2 text-sm"
                  />
                  <input
                    type="password"
                    value={edit.api_secret}
                    onChange={(e) =>
                      setCarrierEdits({
                        ...carrierEdits,
                        [c.id]: { ...edit, api_secret: e.target.value },
                      })
                    }
                    placeholder={c.has_api_secret ? '•••••••• (Saved — enter to replace)' : 'API Secret (optional)'}
                    className="rounded-md border bg-background px-3 py-2 text-sm"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => saveCarrier(c.id)}
                    className="rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    Save Credentials
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteRoute)}
        title="Delete Shipping Route"
        description={`Remove the export route to "${deleteRoute?.destination}"?`}
        onCancel={() => setDeleteRoute(null)}
        onConfirm={async () => {
          if (!deleteRoute) return
          await fetch(`/api/admin/logistics/routes?id=${deleteRoute.id}`, { method: 'DELETE' })
          setDeleteRoute(null)
          await loadAll()
        }}
      />

      <ConfirmDialog
        open={Boolean(deleteShipment)}
        title="Delete Tracked Shipment"
        description={`Remove shipment "${deleteShipment?.tracking_number}" and its tracking history from the database?`}
        onCancel={() => setDeleteShipment(null)}
        onConfirm={async () => {
          if (!deleteShipment) return
          await fetch(`/api/admin/logistics/shipments?id=${deleteShipment.id}`, { method: 'DELETE' })
          setDeleteShipment(null)
          await loadAll()
        }}
      />
    </div>
  )
}
