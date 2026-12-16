'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Activity,
  ArrowRight,
  Eye,
  FilePlus2,
  Inbox,
  Package,
  PackagePlus,
  Ship,
  TrendingUp,
  Upload,
} from 'lucide-react'

type DashboardData = {
  stats: {
    totalVisitors: number
    totalInquiries: number
    publishedProducts: number
    trackedShipments: number
  }
  visitorSeries: { date: string; label: string; visits: number }[]
  recentInquiries: {
    id: number
    name: string
    company: string
    email: string
    status: string
    created_at: string
  }[]
  latestShipments: {
    id: number
    tracking_number: string
    carrier_name: string
    destination: string
    status: string
    last_location: string
    last_event_at: string
    last_synced_at: string | null
  }[]
  recentActivities: {
    id: number
    user_name: string
    user_role: string
    action: string
    module: string
    summary: string
    created_at: string
  }[]
}

const statusColors: Record<string, string> = {
  New: 'bg-accent/20 text-accent-foreground border-accent/40',
  'In Progress': 'bg-blue-50 text-blue-800 border-blue-200',
  Replied: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Closed: 'bg-secondary text-muted-foreground border-border',
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/admin/dashboard')
      .then(async (res) => {
        const json = await res.json()
        if (!res.ok) throw new Error(json.error || 'Failed to load dashboard')
        setData(json)
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load dashboard'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 animate-pulse rounded-xl border bg-card" />
          ))}
        </div>
        <div className="h-72 animate-pulse rounded-xl border bg-card" />
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-6 text-sm text-destructive">
        {error || 'Unable to load dashboard data.'}
      </div>
    )
  }

  const maxVisits = Math.max(1, ...data.visitorSeries.map((d) => d.visits))

  const statCards = [
    {
      label: 'Total Website Visitors',
      value: data.stats.totalVisitors.toLocaleString(),
      icon: Eye,
      href: '/admin/reports',
      hint: 'Recorded public page views',
    },
    {
      label: 'Total Customer Inquiries',
      value: data.stats.totalInquiries.toLocaleString(),
      icon: Inbox,
      href: '/admin/inquiries',
      hint: 'Quote requests from buyers',
    },
    {
      label: 'Total Published Products',
      value: data.stats.publishedProducts.toLocaleString(),
      icon: Package,
      href: '/admin/products',
      hint: 'Active catalog items',
    },
    {
      label: 'Total Tracked Shipments',
      value: data.stats.trackedShipments.toLocaleString(),
      icon: Ship,
      href: '/admin/logistics',
      hint: 'Synced container references',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Quick Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-5">
        <div>
          <h2 className="font-display text-lg font-bold text-foreground">Operations Overview</h2>
          <p className="text-sm text-muted-foreground">
            Manage VolumenCocomo Apparel Inc. content, catalog, shipments, and buyer inquiries.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <PackagePlus className="size-4" />
            Add Product
          </Link>
          <Link
            href="/admin/pages"
            className="inline-flex items-center gap-2 rounded-md border bg-background px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-secondary"
          >
            <FilePlus2 className="size-4 text-primary" />
            Manage Pages
          </Link>
          <Link
            href="/admin/media"
            className="inline-flex items-center gap-2 rounded-md border bg-background px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-secondary"
          >
            <Upload className="size-4 text-primary" />
            Upload Media
          </Link>
          <Link
            href="/admin/logistics"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-3.5 py-2 text-xs font-semibold text-accent-foreground hover:opacity-90"
          >
            <Ship className="size-4" />
            Track Container
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group rounded-xl border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {card.label}
                </span>
                <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-4" />
                </span>
              </div>
              <p className="mt-3 font-display text-3xl font-bold text-foreground">{card.value}</p>
              <p className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                <span>{card.hint}</span>
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </p>
            </Link>
          )
        })}
      </div>

      {/* Visitor Analytics Chart + Recent Admin Activities */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border bg-card p-6 lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="flex items-center gap-2 font-display text-base font-bold">
                <TrendingUp className="size-4 text-primary" />
                Website Visitor Analytics (Last 14 Days)
              </h3>
              <p className="text-xs text-muted-foreground">
                Live page views recorded from the public VolumeCocomo website
              </p>
            </div>
            <Link href="/admin/reports" className="text-xs font-semibold text-primary hover:underline">
              Full Report
            </Link>
          </div>

          <div className="flex h-52 items-end gap-2 border-b pb-3">
            {data.visitorSeries.map((day) => {
              const heightPct = Math.max(4, Math.round((day.visits / maxVisits) * 100))
              return (
                <div key={day.date} className="group flex flex-1 flex-col items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-foreground opacity-0 transition-opacity group-hover:opacity-100">
                    {day.visits}
                  </span>
                  <div className="flex h-36 w-full items-end">
                    <div
                      title={`${day.label}: ${day.visits} visits`}
                      style={{ height: `${heightPct}%` }}
                      className="w-full rounded-t-md bg-primary/85 transition-colors group-hover:bg-accent"
                    />
                  </div>
                  <span className="text-[10px] text-muted-foreground">{day.label.split(' ')[1]}</span>
                </div>
              )
            })}
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <span>{data.visitorSeries[0]?.label}</span>
            <span>{data.visitorSeries[data.visitorSeries.length - 1]?.label}</span>
          </div>
        </div>

        {/* Recent Admin Activities */}
        <div className="rounded-xl border bg-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-base font-bold">
              <Activity className="size-4 text-primary" />
              Recent Admin Activities
            </h3>
            <Link href="/admin/activity-logs" className="text-xs font-semibold text-primary hover:underline">
              View All
            </Link>
          </div>
          {data.recentActivities.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">No admin actions recorded yet.</p>
          ) : (
            <ul className="space-y-3">
              {data.recentActivities.map((act) => (
                <li key={act.id} className="border-b pb-3 last:border-b-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase text-foreground">
                      {act.action}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {new Date(act.created_at).toLocaleString()}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-foreground">{act.summary}</p>
                  <p className="text-[11px] text-muted-foreground">by {act.user_name}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Recent Inquiries & Latest Shipments */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border bg-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-base font-bold">Recent Customer Inquiries</h3>
            <Link href="/admin/inquiries" className="text-xs font-semibold text-primary hover:underline">
              Manage Inquiries
            </Link>
          </div>
          {data.recentInquiries.length === 0 ? (
            <div className="rounded-lg border border-dashed bg-background p-6 text-center text-sm text-muted-foreground">
              No customer inquiries yet. Inquiries submitted on the public Contact page will appear here automatically.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b text-xs text-muted-foreground">
                    <th className="pb-2 font-semibold">Company</th>
                    <th className="pb-2 font-semibold">Contact</th>
                    <th className="pb-2 font-semibold">Status</th>
                    <th className="pb-2 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {data.recentInquiries.map((inq) => (
                    <tr key={inq.id}>
                      <td className="py-2.5 font-medium">{inq.company}</td>
                      <td className="py-2.5 text-muted-foreground">{inq.name}</td>
                      <td className="py-2.5">
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                            statusColors[inq.status] || statusColors.New
                          }`}
                        >
                          {inq.status}
                        </span>
                      </td>
                      <td className="py-2.5 text-xs text-muted-foreground">
                        {new Date(inq.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="rounded-xl border bg-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-base font-bold">Latest Shipment Activities</h3>
            <Link href="/admin/logistics" className="text-xs font-semibold text-primary hover:underline">
              Logistics & Tracking
            </Link>
          </div>
          {data.latestShipments.length === 0 ? (
            <div className="rounded-lg border border-dashed bg-background p-6 text-center text-sm text-muted-foreground">
              No containers tracked yet. Configure a live carrier API in Logistics & Transit Times to track real
              shipments.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b text-xs text-muted-foreground">
                    <th className="pb-2 font-semibold">Container / Ref</th>
                    <th className="pb-2 font-semibold">Carrier</th>
                    <th className="pb-2 font-semibold">Status</th>
                    <th className="pb-2 font-semibold">Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {data.latestShipments.map((s) => (
                    <tr key={s.id}>
                      <td className="py-2.5 font-mono text-xs font-semibold">{s.tracking_number}</td>
                      <td className="py-2.5 text-muted-foreground">{s.carrier_name}</td>
                      <td className="py-2.5">
                        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                          {s.status}
                        </span>
                      </td>
                      <td className="py-2.5 text-xs text-muted-foreground">{s.last_location || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
