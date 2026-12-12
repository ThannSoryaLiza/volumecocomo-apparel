'use client'

import { useEffect, useState } from 'react'
import { Package, Pencil, Plus, Trash2, X } from 'lucide-react'
import { ConfirmDialog } from '@/components/admin/confirm-dialog'

type Product = {
  id: number
  name: string
  slug: string
  category: 'Tops' | 'Dresses' | 'Shirt' | 'Skirts'
  size_group: 'Missy' | 'Petite' | 'Plus Size'
  description: string
  images: string[]
  moq: string
  lead_time: string
  status: 'Draft' | 'Published'
  created_at: string
  updated_at: string
}

const CATEGORIES = ['Tops', 'Dresses', 'Shirt', 'Skirts'] as const
const SIZE_GROUPS = ['Missy', 'Petite', 'Plus Size'] as const

const emptyForm = {
  name: '',
  category: 'Tops' as Product['category'],
  size_group: 'Missy' as Product['size_group'],
  description: '',
  images: ['/images/cat-tops.png'],
  moq: '600 pcs per style / 300 per color',
  lead_time: '45 – 60 days after PP approval',
  status: 'Draft' as Product['status'],
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [catFilter, setCatFilter] = useState('All')
  const [sizeFilter, setSizeFilter] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [newImageUrl, setNewImageUrl] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null)

  async function loadProducts() {
    setLoading(true)
    const res = await fetch('/api/admin/products')
    const data = await res.json()
    if (res.ok) setProducts(data.products)
    setLoading(false)
  }

  useEffect(() => {
    loadProducts()
  }, [])

  function openCreate() {
    setEditingId(null)
    setForm(emptyForm)
    setNewImageUrl('')
    setError('')
    setModalOpen(true)
  }

  function openEdit(p: Product) {
    setEditingId(p.id)
    setForm({
      name: p.name,
      category: p.category,
      size_group: p.size_group,
      description: p.description,
      images: p.images.length ? p.images : ['/images/cat-tops.png'],
      moq: p.moq,
      lead_time: p.lead_time,
      status: p.status,
    })
    setNewImageUrl('')
    setError('')
    setModalOpen(true)
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const res = await fetch('/api/admin/products', {
        method: editingId ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingId ? { id: editingId, ...form } : form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to save product')
      setModalOpen(false)
      await loadProducts()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return
    setSaving(true)
    await fetch(`/api/admin/products?id=${deleteTarget.id}`, { method: 'DELETE' })
    setSaving(false)
    setDeleteTarget(null)
    await loadProducts()
  }

  const filtered = products.filter((p) => {
    if (catFilter !== 'All' && p.category !== catFilter) return false
    if (sizeFilter !== 'All' && p.size_group !== sizeFilter) return false
    return true
  })

  const inputClass =
    'mt-1.5 w-full rounded-md border bg-background px-3.5 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold">Products & Collections</h2>
          <p className="text-sm text-muted-foreground">
            Manage Tops, Dresses, Shirt, and Skirts across Missy, Petite, and Plus Size blocks.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="size-4" />
          Add Product
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border bg-card p-4">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-medium text-muted-foreground">Category:</span>
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="rounded-md border bg-background px-3 py-1.5 text-sm"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="font-medium text-muted-foreground">Size Group:</span>
          <select
            value={sizeFilter}
            onChange={(e) => setSizeFilter(e.target.value)}
            className="rounded-md border bg-background px-3 py-1.5 text-sm"
          >
            <option value="All">All Size Groups</option>
            {SIZE_GROUPS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <span className="ml-auto text-xs text-muted-foreground">{filtered.length} product(s)</span>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Product</th>
                <th className="px-5 py-3.5 font-semibold">Category</th>
                <th className="px-5 py-3.5 font-semibold">Size Group</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold">Created / Updated</th>
                <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-muted-foreground">
                    Loading products...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-muted-foreground">
                    No products match the selected filters.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-background/60">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        {p.images[0] ? (
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="size-11 rounded-md border object-cover"
                          />
                        ) : (
                          <span className="flex size-11 items-center justify-center rounded-md border bg-secondary">
                            <Package className="size-4 text-muted-foreground" />
                          </span>
                        )}
                        <div>
                          <p className="font-semibold text-foreground">{p.name}</p>
                          <p className="line-clamp-1 max-w-xs text-xs text-muted-foreground">{p.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-medium">{p.category}</td>
                    <td className="px-5 py-3.5">
                      <span className="rounded bg-secondary px-2.5 py-0.5 text-xs font-semibold">
                        {p.size_group}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          p.status === 'Published'
                            ? 'bg-emerald-50 text-emerald-800'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-muted-foreground">
                      <div>Created: {new Date(p.created_at).toLocaleDateString()}</div>
                      <div>Updated: {new Date(p.updated_at).toLocaleDateString()}</div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(p)}
                          className="rounded-md border p-1.5 text-primary hover:bg-primary/10"
                          title="Edit product"
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(p)}
                          className="rounded-md border p-1.5 text-destructive hover:bg-destructive/10"
                          title="Delete product"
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

      {/* Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/45 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border bg-card shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h3 className="font-display text-lg font-bold">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded p-1 hover:bg-secondary">
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4 p-6">
              {error && (
                <div className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
                  {error}
                </div>
              )}
              <label className="block text-sm font-medium">
                Product Name *
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block text-sm font-medium">
                  Category *
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as Product['category'] })}
                    className={inputClass}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm font-medium">
                  Size Group *
                  <select
                    value={form.size_group}
                    onChange={(e) => setForm({ ...form, size_group: e.target.value as Product['size_group'] })}
                    className={inputClass}
                  >
                    {SIZE_GROUPS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm font-medium">
                  Status *
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value as Product['status'] })}
                    className={inputClass}
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium">
                  MOQ
                  <input
                    value={form.moq}
                    onChange={(e) => setForm({ ...form, moq: e.target.value })}
                    className={inputClass}
                  />
                </label>
                <label className="block text-sm font-medium">
                  Lead Time
                  <input
                    value={form.lead_time}
                    onChange={(e) => setForm({ ...form, lead_time: e.target.value })}
                    className={inputClass}
                  />
                </label>
              </div>

              <label className="block text-sm font-medium">
                Description
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className={inputClass}
                />
              </label>

              <div>
                <p className="mb-2 text-sm font-medium">Product Images ({form.images.length})</p>
                <div className="flex flex-wrap gap-3">
                  {form.images.map((img, idx) => (
                    <div key={idx} className="relative overflow-hidden rounded-lg border bg-background">
                      <img src={img} alt="Product" className="size-20 object-cover" />
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, images: form.images.filter((_, i) => i !== idx) })}
                        className="absolute top-1 right-1 rounded-full bg-destructive p-0.5 text-white"
                        aria-label="Remove image"
                      >
                        <X className="size-3" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex gap-2">
                  <input
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="/images/detail-tops.png or /uploads/..."
                    className="flex-1 rounded-md border bg-background px-3 py-2 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newImageUrl.trim()) return
                      setForm({ ...form, images: [...form.images, newImageUrl.trim()] })
                      setNewImageUrl('')
                    }}
                    className="rounded-md border px-3 py-2 text-xs font-semibold hover:bg-secondary"
                  >
                    Add Image
                  </button>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-md bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Product"
        description={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        loading={saving}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  )
}
