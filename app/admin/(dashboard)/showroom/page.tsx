'use client'

import { useEffect, useState } from 'react'
import { Plus, Save, Store, Trash2 } from 'lucide-react'

type ShowroomData = {
  headline: string
  address: string
  visitingHours: string
  bookingEmail: string
  description: string
  featuredImages: string[]
}

export default function AdminShowroomPage() {
  const [form, setForm] = useState<ShowroomData | null>(null)
  const [newImage, setNewImage] = useState('')
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    fetch('/api/admin/sections?key=showroom')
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
      body: JSON.stringify({ key: 'showroom', data: form }),
    })
    setSaving(false)
    setStatus(res.ok ? 'Showroom content saved.' : 'Failed to save showroom content.')
  }

  if (!form) return <div className="h-64 animate-pulse rounded-xl border bg-card" />

  const inputClass =
    'mt-1.5 w-full rounded-md border bg-background px-3.5 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-5">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Store className="size-5" />
          </span>
          <div>
            <h2 className="font-display text-xl font-bold">Showroom</h2>
            <p className="text-sm text-muted-foreground">
              Manage buyer showroom details, visiting hours, and featured gallery images.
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

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border bg-card p-6">
          <label className="block text-sm font-medium">
            Showroom Headline
            <input
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              className={inputClass}
            />
          </label>
          <label className="block text-sm font-medium">
            Address
            <input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className={inputClass}
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              Visiting Hours
              <input
                value={form.visitingHours}
                onChange={(e) => setForm({ ...form, visitingHours: e.target.value })}
                className={inputClass}
              />
            </label>
            <label className="block text-sm font-medium">
              Appointment Email
              <input
                value={form.bookingEmail}
                onChange={(e) => setForm({ ...form, bookingEmail: e.target.value })}
                className={inputClass}
              />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Showroom Description
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className={inputClass}
            />
          </label>
        </div>

        <div className="space-y-4 rounded-xl border bg-card p-6">
          <h3 className="font-display text-base font-bold">Featured Showroom Images</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {form.featuredImages.map((img, idx) => (
              <div key={idx} className="overflow-hidden rounded-lg border bg-background">
                <img src={img} alt="Showroom" className="h-32 w-full object-cover" />
                <div className="flex items-center justify-between px-3 py-2 text-xs">
                  <span className="truncate text-muted-foreground">{img}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({ ...form, featuredImages: form.featuredImages.filter((_, i) => i !== idx) })
                    }
                    className="text-destructive"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 pt-2">
            <input
              value={newImage}
              onChange={(e) => setNewImage(e.target.value)}
              placeholder="/images/showroom.png"
              className="flex-1 rounded-md border bg-background px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={() => {
                if (!newImage.trim()) return
                setForm({ ...form, featuredImages: [...form.featuredImages, newImage.trim()] })
                setNewImage('')
              }}
              className="inline-flex items-center gap-1 rounded-md border px-3 py-2 text-xs font-semibold hover:bg-secondary"
            >
              <Plus className="size-3.5" /> Add Image
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}
