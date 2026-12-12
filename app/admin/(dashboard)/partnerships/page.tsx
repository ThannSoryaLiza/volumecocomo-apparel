'use client'

import { useEffect, useState } from 'react'
import { Handshake, Plus, Save, Trash2 } from 'lucide-react'

type PartnershipsData = {
  headline: string
  description: string
  highlights: { title: string; detail: string }[]
}

export default function AdminPartnershipsPage() {
  const [form, setForm] = useState<PartnershipsData | null>(null)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    fetch('/api/admin/sections?key=partnerships')
      .then((r) => r.json())
      .then((res) => setForm(res.data))
  }, [])

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!form) return
    setSaving(true)
    setStatus('')
    const res = await fetch('/api/admin/sections', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: 'partnerships', data: form }),
    })
    setSaving(false)
    setStatus(res.ok ? 'Partnerships content saved.' : 'Failed to save partnerships content.')
  }

  if (!form) return <div className="h-64 animate-pulse rounded-xl border bg-card" />

  const inputClass =
    'mt-1.5 w-full rounded-md border bg-background px-3.5 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-5">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Handshake className="size-5" />
          </span>
          <div>
            <h2 className="font-display text-xl font-bold">Partnerships</h2>
            <p className="text-sm text-muted-foreground">
              Manage buyer collaboration messaging and manufacturing partnership highlights.
            </p>
          </div>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
        >
          <Save className="size-4" />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {status && (
        <div className="rounded-md border border-emerald-600/30 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {status}
        </div>
      )}

      <div className="space-y-4 rounded-xl border bg-card p-6">
        <label className="block text-sm font-medium">
          Headline
          <input
            value={form.headline}
            onChange={(e) => setForm({ ...form, headline: e.target.value })}
            className={inputClass}
          />
        </label>
        <label className="block text-sm font-medium">
          Description
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className={inputClass}
          />
        </label>

        <div className="pt-2">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-base font-bold">Partnership Pillars</h3>
            <button
              type="button"
              onClick={() =>
                setForm({ ...form, highlights: [...form.highlights, { title: '', detail: '' }] })
              }
              className="inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-xs font-semibold hover:bg-secondary"
            >
              <Plus className="size-3.5" /> Add Pillar
            </button>
          </div>
          <div className="space-y-3">
            {form.highlights.map((h, idx) => (
              <div key={idx} className="grid gap-3 rounded-lg border bg-background p-4 sm:grid-cols-12">
                <input
                  value={h.title}
                  placeholder="Pillar title"
                  onChange={(e) => {
                    const next = [...form.highlights]
                    next[idx] = { ...h, title: e.target.value }
                    setForm({ ...form, highlights: next })
                  }}
                  className="rounded-md border bg-card px-3 py-2 text-sm sm:col-span-4"
                />
                <input
                  value={h.detail}
                  placeholder="Description"
                  onChange={(e) => {
                    const next = [...form.highlights]
                    next[idx] = { ...h, detail: e.target.value }
                    setForm({ ...form, highlights: next })
                  }}
                  className="rounded-md border bg-card px-3 py-2 text-sm sm:col-span-7"
                />
                <button
                  type="button"
                  onClick={() =>
                    setForm({ ...form, highlights: form.highlights.filter((_, i) => i !== idx) })
                  }
                  className="flex items-center justify-center rounded-md border p-2 text-destructive hover:bg-destructive/10 sm:col-span-1"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </form>
  )
}
