'use client'

import { useEffect, useState } from 'react'
import { Eye, Inbox, Trash2, X } from 'lucide-react'
import { ConfirmDialog } from '@/components/admin/confirm-dialog'

type Inquiry = {
  id: number
  name: string
  company: string
  email: string
  country: string
  categories: string[]
  size_groups: string[]
  quantity: string
  message: string
  status: 'New' | 'In Progress' | 'Replied' | 'Closed'
  admin_notes: string
  created_at: string
  updated_at: string
}

const STATUSES: Inquiry['status'][] = ['New', 'In Progress', 'Replied', 'Closed']

const statusStyles: Record<string, string> = {
  New: 'bg-accent/25 text-accent-foreground',
  'In Progress': 'bg-blue-50 text-blue-800',
  Replied: 'bg-emerald-50 text-emerald-800',
  Closed: 'bg-secondary text-muted-foreground',
}

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('All')
  const [selected, setSelected] = useState<Inquiry | null>(null)
  const [notes, setNotes] = useState('')
  const [nextStatus, setNextStatus] = useState<Inquiry['status']>('New')
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Inquiry | null>(null)

  async function loadInquiries() {
    setLoading(true)
    const res = await fetch('/api/admin/inquiries')
    const data = await res.json()
    if (res.ok) setInquiries(data.inquiries)
    setLoading(false)
  }

  useEffect(() => {
    loadInquiries()
  }, [])

  function openDetail(inq: Inquiry) {
    setSelected(inq)
    setNextStatus(inq.status)
    setNotes(inq.admin_notes || '')
  }

  async function saveUpdate(e: React.FormEvent) {
    e.preventDefault()
    if (!selected) return
    setSaving(true)
    const res = await fetch('/api/admin/inquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: selected.id, status: nextStatus, admin_notes: notes }),
    })
    setSaving(false)
    if (res.ok) {
      setSelected(null)
      await loadInquiries()
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return
    await fetch(`/api/admin/inquiries?id=${deleteTarget.id}`, { method: 'DELETE' })
    setDeleteTarget(null)
    await loadInquiries()
  }

  const filtered =
    statusFilter === 'All' ? inquiries : inquiries.filter((i) => i.status === statusFilter)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold">Customer Inquiries</h2>
          <p className="text-sm text-muted-foreground">
            Manage quote requests submitted by international buyers and brands.
          </p>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-md border bg-card px-3.5 py-2 text-sm"
        >
          <option value="All">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b bg-secondary/50 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Company / Contact</th>
                <th className="px-5 py-3.5 font-semibold">Email & Country</th>
                <th className="px-5 py-3.5 font-semibold">Categories / Sizes</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold">Inquiry Date</th>
                <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-muted-foreground">
                    Loading inquiries...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-muted-foreground">
                    <Inbox className="mx-auto mb-2 size-8 opacity-40" />
                    No customer inquiries found. Inquiries submitted via the public Contact page will appear here.
                  </td>
                </tr>
              ) : (
                filtered.map((inq) => (
                  <tr key={inq.id} className="hover:bg-background/60">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold">{inq.company}</p>
                      <p className="text-xs text-muted-foreground">{inq.name}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="text-xs font-medium">{inq.email}</p>
                      <p className="text-xs text-muted-foreground">{inq.country || '—'}</p>
                    </td>
                    <td className="px-5 py-3.5 text-xs">
                      <p>{inq.categories.length ? inq.categories.join(', ') : '—'}</p>
                      <p className="text-muted-foreground">
                        {inq.size_groups.length ? inq.size_groups.join(', ') : ''}
                      </p>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          statusStyles[inq.status] || statusStyles.New
                        }`}
                      >
                        {inq.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-muted-foreground">
                      {new Date(inq.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openDetail(inq)}
                          className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold text-primary hover:bg-primary/10"
                        >
                          <Eye className="size-3.5" /> View
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(inq)}
                          className="rounded-md border p-1.5 text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inquiry Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/45 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border bg-card shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <div>
                <h3 className="font-display text-lg font-bold">{selected.company}</h3>
                <p className="text-xs text-muted-foreground">
                  {selected.name} · {selected.email}
                </p>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="rounded p-1 hover:bg-secondary">
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={saveUpdate} className="space-y-4 p-6 text-sm">
              <div className="grid grid-cols-2 gap-3 rounded-lg border bg-background p-4 text-xs">
                <div>
                  <span className="text-muted-foreground">Country:</span>{' '}
                  <strong>{selected.country || 'Not specified'}</strong>
                </div>
                <div>
                  <span className="text-muted-foreground">Annual Volume:</span>{' '}
                  <strong>{selected.quantity || 'Not specified'}</strong>
                </div>
                <div>
                  <span className="text-muted-foreground">Categories:</span>{' '}
                  <strong>{selected.categories.join(', ') || 'None'}</strong>
                </div>
                <div>
                  <span className="text-muted-foreground">Size Groups:</span>{' '}
                  <strong>{selected.size_groups.join(', ') || 'None'}</strong>
                </div>
              </div>

              <div>
                <p className="mb-1.5 font-semibold">Buyer Message</p>
                <div className="rounded-lg border bg-background p-4 leading-relaxed">{selected.message}</div>
              </div>

              <label className="block font-medium">
                Inquiry Status
                <select
                  value={nextStatus}
                  onChange={(e) => setNextStatus(e.target.value as Inquiry['status'])}
                  className="mt-1.5 w-full rounded-md border bg-background px-3.5 py-2"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block font-medium">
                Internal Merchandising Notes
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Record follow-up details, quote sent date, or assigned merchandiser..."
                  className="mt-1.5 w-full rounded-md border bg-background px-3.5 py-2"
                />
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-md border px-4 py-2 font-medium hover:bg-secondary"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-md bg-primary px-5 py-2 font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  {saving ? 'Saving...' : 'Update Inquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Customer Inquiry"
        description={`Are you sure you want to delete the inquiry from "${deleteTarget?.company}"?`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  )
}
