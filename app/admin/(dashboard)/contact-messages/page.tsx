'use client'

import { useEffect, useState } from 'react'
import { Eye, MessageSquare, Trash2, X } from 'lucide-react'
import { ConfirmDialog } from '@/components/admin/confirm-dialog'

type ContactMessage = {
  id: number
  name: string
  email: string
  subject: string
  message: string
  status: 'New' | 'In Progress' | 'Replied' | 'Closed'
  admin_notes: string
  created_at: string
}

const STATUSES: ContactMessage['status'][] = ['New', 'In Progress', 'Replied', 'Closed']

export default function AdminContactMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<ContactMessage | null>(null)
  const [status, setStatus] = useState<ContactMessage['status']>('New')
  const [notes, setNotes] = useState('')
  const [deleteTarget, setDeleteTarget] = useState<ContactMessage | null>(null)

  async function loadMessages() {
    setLoading(true)
    const res = await fetch('/api/admin/contact-messages')
    const data = await res.json()
    if (res.ok) setMessages(data.messages)
    setLoading(false)
  }

  useEffect(() => {
    loadMessages()
  }, [])

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault()
    if (!selected) return
    const res = await fetch('/api/admin/contact-messages', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: selected.id, status, admin_notes: notes }),
    })
    if (res.ok) {
      setSelected(null)
      await loadMessages()
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return
    await fetch(`/api/admin/contact-messages?id=${deleteTarget.id}`, { method: 'DELETE' })
    setDeleteTarget(null)
    await loadMessages()
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold">Contact Messages</h2>
        <p className="text-sm text-muted-foreground">
          Review and respond to general contact messages sent to VolumeCocomo Apparel Inc.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b bg-secondary/50 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Sender</th>
                <th className="px-5 py-3.5 font-semibold">Subject</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold">Date</th>
                <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-muted-foreground">
                    Loading messages...
                  </td>
                </tr>
              ) : messages.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center text-muted-foreground">
                    <MessageSquare className="mx-auto mb-2 size-8 opacity-40" />
                    No contact messages received yet.
                  </td>
                </tr>
              ) : (
                messages.map((m) => (
                  <tr key={m.id} className="hover:bg-background/60">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold">{m.name}</p>
                      <p className="text-xs text-muted-foreground">{m.email}</p>
                    </td>
                    <td className="px-5 py-3.5 font-medium">{m.subject}</td>
                    <td className="px-5 py-3.5">
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                        {m.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-muted-foreground">
                      {new Date(m.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setSelected(m)
                            setStatus(m.status)
                            setNotes(m.admin_notes || '')
                          }}
                          className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold text-primary hover:bg-primary/10"
                        >
                          <Eye className="size-3.5" /> View
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(m)}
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

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/45 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-xl border bg-card shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <div>
                <h3 className="font-display text-lg font-bold">{selected.subject}</h3>
                <p className="text-xs text-muted-foreground">
                  {selected.name} · {selected.email}
                </p>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="rounded p-1 hover:bg-secondary">
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleUpdate} className="space-y-4 p-6 text-sm">
              <div className="rounded-lg border bg-background p-4 leading-relaxed">{selected.message}</div>
              <label className="block font-medium">
                Status
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as ContactMessage['status'])}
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
                Admin Notes
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1.5 w-full rounded-md border bg-background px-3.5 py-2"
                />
              </label>
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setSelected(null)} className="rounded-md border px-4 py-2">
                  Close
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-primary px-5 py-2 font-semibold text-primary-foreground"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Contact Message"
        description={`Delete message "${deleteTarget?.subject}" from ${deleteTarget?.name}?`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  )
}
