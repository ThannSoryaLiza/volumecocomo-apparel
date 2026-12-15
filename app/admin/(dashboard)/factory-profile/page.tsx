'use client'

import { useEffect, useState } from 'react'
import { Factory, Plus, Save, Trash2 } from 'lucide-react'

type FactoryProfileData = {
  companyName: string
  location: string
  email: string
  phone: string
  hours: string
  facilitySize: string
  monthlyCapacity: string
  onTimeRate: string
  overview: string
  facilities: string[]
  capabilities: string[]
}

export default function AdminFactoryProfilePage() {
  const [form, setForm] = useState<FactoryProfileData | null>(null)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState('')
  const [newFacility, setNewFacility] = useState('')
  const [newCapability, setNewCapability] = useState('')

  useEffect(() => {
    fetch('/api/admin/sections?key=factory_profile')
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
      body: JSON.stringify({ key: 'factory_profile', data: form }),
    })
    setSaving(false)
    setStatus(res.ok ? 'Factory profile saved successfully.' : 'Failed to save factory profile.')
  }

  if (!form) return <div className="h-64 animate-pulse rounded-xl border bg-card" />

  const inputClass =
    'mt-1.5 w-full rounded-md border bg-background px-3.5 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-5">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Factory className="size-5" />
          </span>
          <div>
            <h2 className="font-display text-xl font-bold">Factory Profile</h2>
            <p className="text-sm text-muted-foreground">
              Manage factory information, Phnom Penh SEZ facilities, and production capabilities.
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
          <h3 className="font-display text-base font-bold">General Factory Information</h3>
          <label className="block text-sm font-medium">
            Company Name
            <input
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
              className={inputClass}
            />
          </label>
          <label className="block text-sm font-medium">
            Location
            <input
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className={inputClass}
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              Email
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClass}
              />
            </label>
            <label className="block text-sm font-medium">
              Phone
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputClass}
              />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Operating Hours
            <input
              value={form.hours}
              onChange={(e) => setForm({ ...form, hours: e.target.value })}
              className={inputClass}
            />
          </label>
          <label className="block text-sm font-medium">
            Overview
            <textarea
              rows={3}
              value={form.overview}
              onChange={(e) => setForm({ ...form, overview: e.target.value })}
              className={inputClass}
            />
          </label>
        </div>

        <div className="space-y-6">
          <div className="space-y-4 rounded-xl border bg-card p-6">
            <h3 className="font-display text-base font-bold">Capacity & Facilities</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Monthly Capacity
                <input
                  value={form.monthlyCapacity}
                  onChange={(e) => setForm({ ...form, monthlyCapacity: e.target.value })}
                  className={inputClass}
                />
              </label>
              <label className="block text-sm font-medium">
                On-Time Shipment Rate
                <input
                  value={form.onTimeRate}
                  onChange={(e) => setForm({ ...form, onTimeRate: e.target.value })}
                  className={inputClass}
                />
              </label>
            </div>
            <div>
              <p className="mb-2 text-sm font-medium">Factory Facilities</p>
              <ul className="space-y-2">
                {form.facilities.map((item, idx) => (
                  <li key={idx} className="flex items-center justify-between gap-2 rounded-md border bg-background px-3 py-2 text-sm">
                    <span>{item}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setForm({ ...form, facilities: form.facilities.filter((_, i) => i !== idx) })
                      }
                      className="text-destructive hover:opacity-80"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-2 flex gap-2">
                <input
                  value={newFacility}
                  onChange={(e) => setNewFacility(e.target.value)}
                  placeholder="Add facility..."
                  className="flex-1 rounded-md border bg-background px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newFacility.trim()) return
                    setForm({ ...form, facilities: [...form.facilities, newFacility.trim()] })
                    setNewFacility('')
                  }}
                  className="inline-flex items-center gap-1 rounded-md border px-3 py-2 text-xs font-semibold hover:bg-secondary"
                >
                  <Plus className="size-3.5" /> Add
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-3 rounded-xl border bg-card p-6">
            <h3 className="font-display text-base font-bold">Production Capabilities</h3>
            <ul className="space-y-2">
              {form.capabilities.map((item, idx) => (
                <li key={idx} className="flex items-center justify-between gap-2 rounded-md border bg-background px-3 py-2 text-sm">
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({ ...form, capabilities: form.capabilities.filter((_, i) => i !== idx) })
                    }
                    className="text-destructive hover:opacity-80"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <input
                value={newCapability}
                onChange={(e) => setNewCapability(e.target.value)}
                placeholder="Add capability..."
                className="flex-1 rounded-md border bg-background px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newCapability.trim()) return
                  setForm({ ...form, capabilities: [...form.capabilities, newCapability.trim()] })
                  setNewCapability('')
                }}
                className="inline-flex items-center gap-1 rounded-md border px-3 py-2 text-xs font-semibold hover:bg-secondary"
              >
                <Plus className="size-3.5" /> Add
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  )
}
